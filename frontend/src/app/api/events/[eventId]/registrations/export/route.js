import ExcelJS from "exceljs";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const HEADERS = [
  "Event",
  "Team Name",
  "Registration Code",
  "Participant Type",
  "Full Name",
  "USN",
  "College",
  "Department",
  "Academic Year",
  "Phone",
  "Email",
  "IEEE Member",
  "IEEE Membership Number",
  "Team Size",
  "Registered At",
];

function sanitizeSpreadsheetText(value) {
  const text = value == null ? "" : String(value);

  // Prevent spreadsheet formula injection.
  return /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
}

function csvEscape(value) {
  const safeText = sanitizeSpreadsheetText(value);
  return `"${safeText.replace(/"/g, '""')}"`;
}

function createCsv(rows) {
  return [
    rows[0].map(csvEscape).join(","),
    ...rows.slice(1).map((row) => row.map(csvEscape).join(",")),
  ].join("\r\n");
}

function safeFilename(value) {
  return (
    String(value || "event")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "event"
  );
}

function buildParticipantRows(event, registrations, membersByRegistration) {
  const rows = [];
  const teamSpans = [];

  for (const registration of registrations || []) {
    const registrationCode =
      registration.registration_code ||
      registration.registration_number ||
      "";
    const isIeeeMember =
      registration.leader_is_ieee_member ?? registration.is_ieee_member;
    const ieeeMembershipNumber =
      registration.leader_ieee_membership_number ||
      registration.ieee_membership_number ||
      "";
    const teamName = registration.team_name || "";

    const startIndex = rows.length;

    // Team leader row.
    rows.push([
      event.title,
      teamName,
      registrationCode,
      "Team Leader",
      registration.leader_name || "",
      registration.leader_usn || "",
      registration.leader_college || "",
      registration.leader_department || "",
      registration.leader_year || "",
      registration.leader_phone || "",
      registration.leader_email || "",
      isIeeeMember ? "Yes" : "No",
      ieeeMembershipNumber,
      registration.team_size ?? "",
      registration.created_at || "",
    ]);

    // Separate row for each additional team member.
    const teamMembers = membersByRegistration.get(registration.id) || [];

    for (const member of teamMembers) {
      rows.push([
        event.title,
        teamName,
        registrationCode,
        "Team Member",
        member.full_name || "",
        member.usn || "",
        member.college || "",
        member.department || "",
        member.year || member.academic_year || "",
        "",
        "",
        "",
        "",
        registration.team_size ?? "",
        registration.created_at || "",
      ]);
    }

    const endIndex = rows.length - 1;
    if (endIndex > startIndex) {
      teamSpans.push({ startIndex, endIndex });
    }
  }

  return { rows, teamSpans };
}

const CELL_BORDER = {
  top: { style: "thin", color: { argb: "FFDCE5EC" } },
  left: { style: "thin", color: { argb: "FFDCE5EC" } },
  bottom: { style: "thin", color: { argb: "FFDCE5EC" } },
  right: { style: "thin", color: { argb: "FFDCE5EC" } },
};

// Columns merged vertically across all members of a team registration.
const TEAM_MERGED_HEADERS = [
  "Team Name",
  "Registration Code",
  "College",
  "Department",
  "Academic Year",
];
const TEAM_MERGED_COLUMNS = TEAM_MERGED_HEADERS.map(
  (name) => HEADERS.indexOf(name) + 1
).filter((col) => col > 0);
const TEAM_NAME_COL = HEADERS.indexOf("Team Name") + 1;

async function createExcelBuffer(eventTitle, rows, teamSpans) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "IEEE SB RNSIT";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Participants", {
    views: [{ state: "frozen", ySplit: 1 }],
  });

  const headerRow = sheet.addRow(HEADERS);
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF00629B" },
  };
  headerRow.alignment = { vertical: "middle", horizontal: "center" };
  headerRow.height = 24;

  for (const row of rows) {
    const addedRow = sheet.addRow(row.map(sanitizeSpreadsheetText));
    addedRow.alignment = { vertical: "middle" };
  }

  // Add subtle borders to all populated cells before merging team cells.
  sheet.eachRow((row) => {
    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.border = CELL_BORDER;
    });
  });

  // Merge Team Name, Registration Code, College, Department, and Academic Year per team.
  for (const { startIndex, endIndex } of teamSpans) {
    const startExcelRow = startIndex + 2; // +1 for 1-based indexing, +1 for header row
    const endExcelRow = endIndex + 2;

    for (const col of TEAM_MERGED_COLUMNS) {
      sheet.mergeCells(startExcelRow, col, endExcelRow, col);
      const mergedCell = sheet.getCell(startExcelRow, col);
      mergedCell.alignment = {
        vertical: "middle",
        horizontal: "center",
        wrapText: true,
      };
      if (col === TEAM_NAME_COL) {
        mergedCell.font = { bold: true, color: { argb: "FF10243A" } };
      }
      mergedCell.border = CELL_BORDER;
    }
  }

  // Auto-fit column widths with padding.
  HEADERS.forEach((header, colIdx) => {
    let maxLength = header.length;
    for (const row of rows) {
      const cellLen = String(row[colIdx] ?? "").length;
      if (cellLen > maxLength) {
        maxLength = cellLen;
      }
    }
    sheet.getColumn(colIdx + 1).width = Math.min(Math.max(maxLength + 4, 12), 42);
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

export async function GET(request, { params }) {
  try {
    const { eventId } = await params;

    if (!eventId) {
      return NextResponse.json(
        { error: "Event ID is required." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Authenticate user.
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please sign in as an administrator." },
        { status: 401 }
      );
    }

    // Verify active administrator status.
    const { data: admin, error: adminError } = await supabase
      .rpc("get_current_admin_profile")
      .maybeSingle();

    if (adminError) {
      console.error("Admin verification error:", adminError);

      return NextResponse.json(
        { error: "Unable to verify administrator access." },
        { status: 500 }
      );
    }

    if (
      !admin ||
      admin.user_id !== user.id ||
      admin.is_active !== true
    ) {
      return NextResponse.json(
        { error: "Active administrator access required." },
        { status: 403 }
      );
    }

    // Retrieve event details.
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("id, title, status")
      .eq("id", String(eventId))
      .maybeSingle();

    if (eventError) {
      console.error("Event lookup error:", eventError);

      return NextResponse.json(
        { error: "Unable to retrieve event details." },
        { status: 500 }
      );
    }

    if (!event) {
      return NextResponse.json(
        { error: "Event not found." },
        { status: 404 }
      );
    }

    // Do not allow exports for completed events.
    if (event.status === "completed") {
      return NextResponse.json(
        {
          error:
            "Participant exports are unavailable for completed events.",
        },
        { status: 403 }
      );
    }

    // Fetch registrations.
    const { data: registrations, error: registrationsError } =
      await supabase
        .from("event_registrations")
        .select("*")
        .eq("event_id", String(eventId))
        .order("created_at", { ascending: true });

    if (registrationsError) {
      console.error(
        "Registration export query error:",
        registrationsError
      );

      return NextResponse.json(
        {
          error:
            "Unable to retrieve registrations. Check the registration table RLS policies.",
        },
        { status: 500 }
      );
    }

    // Fetch additional team members.
    const registrationIds = (registrations || []).map((item) => item.id);

    let members = [];

    if (registrationIds.length > 0) {
      const { data: memberData, error: membersError } = await supabase
        .from("event_registration_members")
        .select("*")
        .in("registration_id", registrationIds)
        .order("created_at", { ascending: true });

      if (membersError) {
        console.error(
          "Team member export query error:",
          membersError
        );

        return NextResponse.json(
          {
            error:
              "Unable to retrieve team members. Check the registration member table RLS policies.",
          },
          { status: 500 }
        );
      }

      members = memberData || [];
    }

    // Group members by registration ID.
    const membersByRegistration = new Map();

    for (const member of members) {
      const list = membersByRegistration.get(member.registration_id) || [];
      list.push(member);
      membersByRegistration.set(member.registration_id, list);
    }

    const { rows, teamSpans } = buildParticipantRows(
      event,
      registrations,
      membersByRegistration
    );

    const { searchParams } = new URL(request.url);
    const format = (searchParams.get("format") || "xlsx").toLowerCase();
    const baseName = safeFilename(event.title);

    if (format === "csv") {
      const csv = "\uFEFF" + createCsv([HEADERS, ...rows]);
      return new Response(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${baseName}-participants.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const excelBuffer = await createExcelBuffer(event.title, rows, teamSpans);

    return new Response(excelBuffer, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${baseName}-participants.xlsx"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Participant export error:", error);

    return NextResponse.json(
      { error: "Unable to export participant details." },
      { status: 500 }
    );
  }
}
