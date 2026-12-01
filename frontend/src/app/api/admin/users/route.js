import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";

const VALID_ROLES = ["super_admin", "admin", "editor"];

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getActiveSuperAdmin(supabase) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  const { data: profile, error } = await supabase
    .rpc("get_current_admin_profile")
    .maybeSingle();

  if (
    error ||
    !profile ||
    profile.role !== "super_admin" ||
    profile.is_active !== true
  ) {
    return {
      error: NextResponse.json(
        { error: "Super Admin permissions required." },
        { status: 403 }
      ),
    };
  }

  return { user, profile };
}

function getRpcStatus(code) {
  switch (code) {
    case "UNAUTHORIZED":
      return 401;
    case "FORBIDDEN":
      return 403;
    case "NOT_FOUND":
      return 404;
    case "LAST_SUPER_ADMIN":
      return 409;
    case "SELF_UPDATE":
    case "SELF_DELETE":
    case "INVALID_INPUT":
    case "INVALID_ROLE":
      return 400;
    default:
      return 400;
  }
}

// GET: Fetch administrators
export async function GET() {
  try {
    const supabase = await createClient();
    const auth = await getActiveSuperAdmin(supabase);

    if (auth.error) return auth.error;

    const { data, error } = await supabase
      .from("admin_users")
      .select(
        "user_id, email, role, is_active, created_at, created_by"
      )
      .order("created_at", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ data: data || [] });
  } catch (error) {
    console.error("GET /api/admin/users:", error);

    return NextResponse.json(
      { error: "Failed to fetch administrators." },
      { status: 500 }
    );
  }
}

// POST: Add administrator
export async function POST(request) {
  try {
    const supabase = await createClient();
    const auth = await getActiveSuperAdmin(supabase);

    if (auth.error) return auth.error;

    const body = await request.json().catch(() => null);

    const email =
      typeof body?.p_email === "string"
        ? body.p_email.trim().toLowerCase()
        : "";

    const role = body?.p_role;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (!VALID_ROLES.includes(role)) {
      return NextResponse.json(
        { error: "Choose a valid role." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc(
      "admin_provision_user",
      {
        p_email: email,
        p_role: role,
      }
    );

    if (error) throw error;

    if (!data?.success) {
      return NextResponse.json(
        {
          error: data?.message || "Could not add administrator.",
          code: data?.code,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/users:", error);

    return NextResponse.json(
      { error: "Failed to add administrator." },
      { status: 500 }
    );
  }
}

// PATCH: Change role or active status
export async function PATCH(request) {
  try {
    const supabase = await createClient();
    const auth = await getActiveSuperAdmin(supabase);

    if (auth.error) return auth.error;

    const body = await request.json().catch(() => null);

    const { userId, role, is_active: isActive } = body || {};

    if (!userId || !UUID_REGEX.test(userId)) {
      return NextResponse.json(
        { error: "A valid administrator ID is required." },
        { status: 400 }
      );
    }

    if (role === undefined && isActive === undefined) {
      return NextResponse.json(
        { error: "No administrator changes supplied." },
        { status: 400 }
      );
    }

    if (role !== undefined && !VALID_ROLES.includes(role)) {
      return NextResponse.json(
        { error: "Invalid administrator role." },
        { status: 400 }
      );
    }

    if (
      isActive !== undefined &&
      typeof isActive !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Invalid active status." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc(
      "admin_update_user",
      {
        p_user_id: userId,
        p_role: role ?? null,
        p_is_active: isActive ?? null,
      }
    );

    if (error) throw error;

    if (!data?.success) {
      return NextResponse.json(
        { error: data?.message || "Could not update administrator." },
        { status: getRpcStatus(data?.code) }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PATCH /api/admin/users:", error);

    return NextResponse.json(
      { error: "Failed to update administrator." },
      { status: 500 }
    );
  }
}

// DELETE: Permanently remove administrator access
export async function DELETE(request) {
  try {
    const supabase = await createClient();
    const auth = await getActiveSuperAdmin(supabase);

    if (auth.error) return auth.error;

    const userId = request.nextUrl.searchParams.get("userId");

    if (!userId || !UUID_REGEX.test(userId)) {
      return NextResponse.json(
        { error: "A valid administrator ID is required." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc(
      "admin_delete_user",
      { p_user_id: userId }
    );

    if (error) throw error;

    if (!data?.success) {
      return NextResponse.json(
        { error: data?.message || "Could not delete administrator." },
        { status: getRpcStatus(data?.code) }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Administrator permanently deleted.",
    });
  } catch (error) {
    console.error("DELETE /api/admin/users:", error);

    return NextResponse.json(
      { error: "Failed to delete administrator." },
      { status: 500 }
    );
  }
}