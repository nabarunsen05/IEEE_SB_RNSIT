"use client";

import { useEffect, useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import {
  AlertTriangle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
  X,
} from "lucide-react";

const ROLES = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "super_admin", label: "Super Admin" },
];

export default function AdminManagement() {
  const {
    adminUsers = [],
    adminUsersLoading,
    adminUsersError,
    fetchAdminUsers,
    addAdminUser,
    adminProfile,
  } = useAdmin();

  const [requests, setRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ email: "", role: "admin" });
  const [submitting, setSubmitting] = useState(false);
  const [roleDrafts, setRoleDrafts] = useState({});
  const [administratorToDelete, setAdministratorToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const isSuperAdmin =
    adminProfile?.role === "super_admin" && adminProfile?.is_active === true;

  const loadRequests = async () => {
    setRequestsLoading(true);
    setRequestError("");

    try {
      const response = await fetch("/api/admin/access-requests", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Could not load access requests.");
      }

      setRequests(result.data || []);
    } catch (error) {
      setRequestError(error.message);
    } finally {
      setRequestsLoading(false);
    }
  };

  useEffect(() => {
    if (isSuperAdmin) {
      fetchAdminUsers();
      loadRequests();
    }
  }, [isSuperAdmin]);

  // Close the confirmation dialog with Escape.
  useEffect(() => {
    if (!administratorToDelete) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !deleting) {
        setAdministratorToDelete(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [administratorToDelete, deleting]);

  const refresh = async () => {
    await Promise.all([fetchAdminUsers(), loadRequests()]);
  };

  const handleRequest = async (requestId, action, role) => {
    setBusyId(requestId);
    setMessage("");

    try {
      const response = await fetch("/api/admin/access-requests", {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, action, role }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Could not process request.");
      }

      setMessage(
        action === "approve"
          ? "Access granted successfully."
          : "Request rejected."
      );
      await refresh();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusyId("");
    }
  };

  const updateAdministrator = async (user, updates) => {
    setBusyId(user.user_id);
    setMessage("");

    try {
      const response = await fetch("/api/admin/users", {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.user_id, ...updates }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Could not update administrator.");
      }

      setMessage("Administrator updated successfully.");
      await fetchAdminUsers();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusyId("");
    }
  };

  const confirmDeleteAdministrator = async () => {
    if (!administratorToDelete) return;

    const user = administratorToDelete;
    setDeleting(true);
    setBusyId(user.user_id);
    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/users?userId=${encodeURIComponent(user.user_id)}`,
        {
          method: "DELETE",
          credentials: "same-origin",
        }
      );
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Could not delete administrator.");
      }

      setAdministratorToDelete(null);
      setMessage("Administrator permanently deleted.");
      await fetchAdminUsers();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setDeleting(false);
      setBusyId("");
    }
  };

  const handleAdd = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const result = await addAdminUser({
        email: form.email.trim(),
        role: form.role,
      });

      if (!result.success) {
        throw new Error(result.message || "Could not add administrator.");
      }

      setShowModal(false);
      setForm({ email: "", role: "admin" });
      setMessage("Administrator added successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isSuperAdmin) return null;

  return (
    <section className="mt-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            Administrator Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage access requests, roles and administrator status.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={refresh}
            disabled={adminUsersLoading || requestsLoading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6EF] bg-white px-4 py-2.5 text-sm text-slate-700 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={
                adminUsersLoading || requestsLoading ? "animate-spin" : ""
              }
            />
            Refresh
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00629B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#00527f]"
          >
            <Plus size={15} />
            Add Administrator
          </button>
        </div>
      </div>

      {message && (
        <p
          role="status"
          className="rounded-lg border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-800"
        >
          {message}
        </p>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#10243A]">
            Pending Access Requests
          </h3>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            {requests.length} Pending
          </span>
        </div>

        {requestError && (
          <p className="text-sm text-rose-600">{requestError}</p>
        )}

        {requestsLoading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading access requests…
          </p>
        ) : requests.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DCE6EF] bg-white px-4 py-8 text-center text-sm text-slate-500">
            No pending access requests.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#DCE6EF] bg-white">
            <table className="min-w-full">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  {["Email", "Requested At", "Grant Role", "Actions"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-left text-xs font-semibold text-slate-500"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => {
                  const selectedRole = roleDrafts[request.id] || "editor";

                  return (
                    <tr
                      key={request.id}
                      className="border-t border-[#E6EDF3]"
                    >
                      <td className="px-4 py-3 text-sm text-[#10243A]">
                        {request.email}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {request.requested_at
                          ? new Date(request.requested_at).toLocaleString()
                          : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={selectedRole}
                          onChange={(event) =>
                            setRoleDrafts((previous) => ({
                              ...previous,
                              [request.id]: event.target.value,
                            }))
                          }
                          className="rounded-lg border border-[#DCE6EF] bg-white px-3 py-2 text-sm"
                        >
                          {ROLES.map((role) => (
                            <option key={role.value} value={role.value}>
                              {role.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            disabled={busyId === request.id}
                            onClick={() =>
                              handleRequest(
                                request.id,
                                "approve",
                                selectedRole
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
                          >
                            <UserCheck size={13} />
                            {busyId === request.id
                              ? "Working…"
                              : "Grant Access"}
                          </button>
                          <button
                            disabled={busyId === request.id}
                            onClick={() =>
                              handleRequest(request.id, "reject")
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700 disabled:opacity-50"
                          >
                            <UserX size={13} />
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-[#00629B]" />
          <h3 className="text-base font-semibold text-[#10243A]">
            Existing Administrators
          </h3>
        </div>

        {adminUsersError && (
          <p className="text-sm text-rose-600">{adminUsersError}</p>
        )}

        {adminUsersLoading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading administrators…
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#DCE6EF] bg-white">
            <table className="min-w-full">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  {["Email", "Role", "Status", "Created At", "Actions"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-left text-xs font-semibold text-slate-500"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {adminUsers.map((user) => (
                  <tr
                    key={user.user_id}
                    className="border-t border-[#E6EDF3]"
                  >
                    <td className="px-4 py-3 text-sm text-[#10243A]">
                      {user.email}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={user.role}
                        disabled={busyId === user.user_id}
                        onChange={(event) =>
                          updateAdministrator(user, {
                            role: event.target.value,
                          })
                        }
                        className="rounded-lg border border-[#DCE6EF] bg-white px-3 py-2 text-sm"
                      >
                        {ROLES.map((role) => (
                          <option key={role.value} value={role.value}>
                            {role.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          user.is_active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          disabled={busyId === user.user_id}
                          onClick={() =>
                            updateAdministrator(user, {
                              is_active: !user.is_active,
                            })
                          }
                          className="rounded-lg border border-[#DCE6EF] px-3 py-2 text-xs font-medium text-slate-700 disabled:opacity-50"
                        >
                          {user.is_active ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          disabled={busyId === user.user_id}
                          onClick={() => setAdministratorToDelete(user)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {adminUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-sm text-slate-500"
                    >
                      No administrators found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#10243A]/45 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#10243A]">
                Add Administrator
              </h3>
              <button
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Google account email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="name@example.com"
                  className="mt-1 w-full rounded-xl border border-[#DCE6EF] px-3 py-2.5 text-sm"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Role
                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#DCE6EF] bg-white px-3 py-2.5 text-sm"
                >
                  {ROLES.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-[#DCE6EF] px-4 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-[#00629B] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                  {submitting ? "Adding…" : "Add Administrator"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Styled confirmation dialog for permanent administrator deletion */}
      {administratorToDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#10243A]/55 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleting) {
              setAdministratorToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-admin-title"
            aria-describedby="delete-admin-description"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E6EDF3] bg-white shadow-2xl"
          >
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                  <AlertTriangle size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3
                    id="delete-admin-title"
                    className="text-lg font-bold text-[#10243A]"
                  >
                    Delete administrator?
                  </h3>
                  <p className="mt-1 break-all text-sm font-medium text-[#00629B]">
                    {administratorToDelete.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setAdministratorToDelete(null)}
                  disabled={deleting}
                  aria-label="Close dialog"
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                >
                  <X size={19} />
                </button>
              </div>

              <p
                id="delete-admin-description"
                className="mt-5 text-sm leading-6 text-slate-600"
              >
                This will permanently remove this person’s administrator
                access from the website. Their Google/Supabase login account
                will not be deleted.
              </p>
              <p className="mt-3 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-800">
                This action cannot be undone. You can add the person again
                later if needed.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-[#E6EDF3] bg-[#F8FAFC] px-6 py-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setAdministratorToDelete(null)}
                disabled={deleting}
                className="rounded-xl border border-[#DCE6EF] bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteAdministrator}
                disabled={deleting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 size={15} />
                {deleting ? "Deleting…" : "Delete Administrator"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
