
import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";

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
        { error: "Super Admin access required" },
        { status: 403 }
      ),
    };
  }

  return { user, profile };
}

// GET: Fetch pending access requests
export async function GET() {
  try {
    const supabase = await createClient();
    const auth = await getActiveSuperAdmin(supabase);

    if (auth.error) return auth.error;

    const { data, error } = await supabase
      .from("admin_access_requests")
      .select(
        "id, user_id, email, status, requested_at"
      )
      .eq("status", "pending")
      .order("requested_at", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ data: data || [] });
  } catch (error) {
    console.error(
      "GET /api/admin/access-requests:",
      error
    );

    return NextResponse.json(
      { error: "Failed to load access requests." },
      { status: 500 }
    );
  }
}

// POST: Submit an access request
export async function POST() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user || !user.email) {
      return NextResponse.json(
        {
          error: "Sign in with Google before requesting access.",
        },
        { status: 401 }
      );
    }

    const { data: existingAdmin, error: adminError } =
      await supabase
        .from("admin_users")
        .select("user_id, is_active")
        .eq("user_id", user.id)
        .maybeSingle();

    if (adminError) throw adminError;

    if (existingAdmin?.is_active) {
      return NextResponse.json(
        {
          error: "This account already has administrator access.",
        },
        { status: 409 }
      );
    }

    const { data, error } = await supabase
      .from("admin_access_requests")
      .upsert(
        {
          user_id: user.id,
          email: user.email.toLowerCase(),
          status: "pending",
          requested_at: new Date().toISOString(),
          reviewed_at: null,
          reviewed_by: null,
          assigned_role: null,
        },
        { onConflict: "user_id" }
      )
      .select("id, email, status, requested_at")
      .single();

    if (error) throw error;

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    console.error(
      "POST /api/admin/access-requests:",
      error
    );

    return NextResponse.json(
      { error: "Failed to submit access request." },
      { status: 500 }
    );
  }
}

// PATCH: Approve or reject an access request
export async function PATCH(request) {
  try {
    const supabase = await createClient();
    const auth = await getActiveSuperAdmin(supabase);

    if (auth.error) return auth.error;

    const body = await request.json().catch(() => null);

    const { requestId, action, role } = body || {};

    if (
      !requestId ||
      !["approve", "reject"].includes(action)
    ) {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    if (
      action === "approve" &&
      !["admin", "editor", "super_admin"].includes(role)
    ) {
      return NextResponse.json(
        { error: "Choose a valid administrator role." },
        { status: 400 }
      );
    }

    const { data: accessRequest, error: requestError } =
      await supabase
        .from("admin_access_requests")
        .select("id, user_id, email, status")
        .eq("id", requestId)
        .eq("status", "pending")
        .maybeSingle();

    if (requestError) throw requestError;

    if (!accessRequest) {
      return NextResponse.json(
        { error: "This request is no longer pending." },
        { status: 404 }
      );
    }

    // Provision the user before marking the request approved.
    if (action === "approve") {
      const {
        data: provisionResult,
        error: provisionError,
      } = await supabase.rpc("admin_provision_user", {
        p_email: accessRequest.email,
        p_role: role,
      });

      if (provisionError) throw provisionError;

      if (!provisionResult?.success) {
        return NextResponse.json(
          {
            error:
              provisionResult?.message ||
              "Could not grant administrator access.",
            code: provisionResult?.code,
          },
          { status: 422 }
        );
      }
    }

    const { error: updateError } = await supabase
      .from("admin_access_requests")
      .update({
        status:
          action === "approve" ? "approved" : "rejected",
        reviewed_at: new Date().toISOString(),
        reviewed_by: auth.user.id,
        assigned_role:
          action === "approve" ? role : null,
      })
      .eq("id", requestId)
      .eq("status", "pending");

    if (updateError) throw updateError;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(
      "PATCH /api/admin/access-requests:",
      error
    );

    return NextResponse.json(
      { error: "Failed to process access request." },
      { status: 500 }
    );
  }
}
