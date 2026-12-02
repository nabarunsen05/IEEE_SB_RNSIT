"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import StyledSelect from "../StyledSelect";
import { useAdmin } from "../../context/AdminContext";
import {
  AlertTriangle,
  Plus,
  ShieldCheck,
  Trash2,
  UserCheck,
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
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!administratorToDelete) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [administratorToDelete]);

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
    // These functions are provided by AdminContext and are intentionally
    // triggered when the current user's Super Admin access becomes available.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuperAdmin]);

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
      await Promise.all([fetchAdminUsers(), loadRequests()]);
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

      setMessage("Administrator role updated successfully.");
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
      await fetchAdminUsers();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isSuperAdmin) return null;

  return (
    <section className="mt-8 min-w-0 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-[#10243A]">
            Administrator Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage access requests, roles and administrator access.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00629B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#00527f] sm:w-auto"
        >
          <Plus size={15} />
          Add Administrator
        </button>
      </div>

      {message && (
        <p
          role="status"
          className="break-words rounded-lg border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-800"
        >
          {message}
        </p>
      )}

      <section className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-[#10243A]">
            Pending Access Requests
          </h3>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            {requests.length} Pending
          </span>
        </div>

        {requestError && (
          <p className="break-words text-sm text-rose-600">{requestError}</p>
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
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-xl border border-[#DCE6EF] bg-white sm:block">
              <table className="w-full">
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
                        <td className="break-all px-4 py-3 text-sm text-[#10243A]">
                          {request.email}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-600">
                          {request.requested_at
                            ? new Date(request.requested_at).toLocaleString()
                            : "—"}
                        </td>
                        <td className="px-4 py-3">
                          <RoleSelect
                            value={selectedRole}
                            onChange={(value) =>
                              setRoleDrafts((previous) => ({
                                ...previous,
                                [request.id]: value,
                              }))
                            }
                          />
                        </td>
                        <td className="px-4 py-3">
                          <RequestActions
                            busy={busyId === request.id}
                            onApprove={() =>
                              handleRequest(request.id, "approve", selectedRole)
                            }
                            onReject={() =>
                              handleRequest(request.id, "reject")
                            }
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards prevent the table columns from being clipped. */}
            <div className="space-y-3 sm:hidden">
              {requests.map((request) => {
                const selectedRole = roleDrafts[request.id] || "editor";
                return (
                  <article
                    key={request.id}
                    className="min-w-0 rounded-xl border border-[#DCE6EF] bg-white p-4 shadow-sm"
                  >
                    <p className="break-all text-sm font-medium leading-5 text-[#10243A]">
                      {request.email}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Requested{" "}
                      {request.requested_at
                        ? new Date(request.requested_at).toLocaleDateString()
                        : "date unavailable"}
                    </p>
                    <label className="mt-3 block text-xs font-semibold text-slate-500">
                      Grant role
                      <RoleSelect
                        value={selectedRole}
                        onChange={(value) =>
                          setRoleDrafts((previous) => ({
                            ...previous,
                            [request.id]: value,
                          }))
                        }
                        className="mt-1 w-full"
                      />
                    </label>
                    <div className="mt-3">
                      <RequestActions
                        busy={busyId === request.id}
                        onApprove={() =>
                          handleRequest(request.id, "approve", selectedRole)
                        }
                        onReject={() =>
                          handleRequest(request.id, "reject")
                        }
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      <section className="min-w-0 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-[#00629B]" />
          <h3 className="text-base font-semibold text-[#10243A]">
            Existing Administrators
          </h3>
          <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-[#00629B]">
            {adminUsers.length}
          </span>
        </div>

        {adminUsersError && (
          <p className="break-words text-sm text-rose-600">{adminUsersError}</p>
        )}

        {adminUsersLoading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading administrators…
          </p>
        ) : adminUsers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DCE6EF] bg-white px-4 py-8 text-center text-sm text-slate-500">
            No administrators found.
          </div>
        ) : (
          <>
            {/* Desktop layout: only the three fields that are needed. */}
            <div className="hidden overflow-visible rounded-xl border border-[#DCE6EF] bg-white sm:block">
              <table className="w-full table-fixed">
                <thead className="bg-[#F8FAFC]">
                  <tr>
                    <th className="w-[55%] px-4 py-3 text-left text-xs font-semibold text-slate-500">
                      Email
                    </th>
                    <th className="w-[25%] px-4 py-3 text-left text-xs font-semibold text-slate-500">
                      Role
                    </th>
                    <th className="w-[20%] px-4 py-3 text-left text-xs font-semibold text-slate-500">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map((user) => (
                    <tr
                      key={user.user_id}
                      className="border-t border-[#E6EDF3]"
                    >
                      <td className="break-all px-4 py-4 text-sm text-[#10243A]">
                        {user.email}
                      </td>
                      <td className="px-4 py-3">
                        <RoleSelect
                          value={user.role}
                          disabled={busyId === user.user_id}
                          onChange={(value) =>
                            updateAdministrator(user, { role: value })
                          }
                        />
                      </td>
                      <td className="px-4 py-3">
                        <DeleteButton
                          disabled={busyId === user.user_id}
                          onClick={() => setAdministratorToDelete(user)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile layout: no horizontal scrolling or clipped email column. */}
            <div className="space-y-3 sm:hidden">
              {adminUsers.map((user) => (
                <article
                  key={user.user_id}
                  className="min-w-0 rounded-xl border border-[#DCE6EF] bg-white p-4 shadow-sm"
                >
                  <p className="break-all text-sm font-semibold leading-5 text-[#10243A]">
                    {user.email}
                  </p>
                  <div className="mt-3 flex min-w-0 items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <RoleSelect
                        value={user.role}
                        disabled={busyId === user.user_id}
                        onChange={(value) =>
                          updateAdministrator(user, { role: value })
                        }
                        className="w-full"
                      />
                    </div>
                    <DeleteButton
                      disabled={busyId === user.user_id}
                      onClick={() => setAdministratorToDelete(user)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#10243A]/45 p-4 backdrop-blur-[2px]">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#10243A]">
                Add Administrator
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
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
                  className="mt-1 w-full min-w-0 rounded-xl border border-[#DCE6EF] px-3 py-2.5 text-sm"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Role
                <StyledSelect
                  value={form.role}
                  onChange={(value) => setForm({ ...form, role: value })}
                  className="mt-1 w-full"
                  options={ROLES}
                  ariaLabel="New administrator role"
                />
              </label>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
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

      {portalReady && administratorToDelete && createPortal(
        <div
          className="fixed inset-0 z-[9999] grid place-items-center overflow-y-auto bg-[#10243A]/55 p-4 backdrop-blur-sm"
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
            className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E6EDF3] bg-white shadow-2xl"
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
        </div>,
        document.body
      )}
    </section>
  );
}

function RoleSelect({ value, onChange, disabled = false, className = "" }) {
  return (
    <StyledSelect
      value={value}
      disabled={disabled}
      onChange={onChange}
      options={ROLES}
      className={className}
      ariaLabel="Administrator role"
    />
  );
}

function RequestActions({ busy, onApprove, onReject }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={onApprove}
        className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
      >
        <UserCheck size={13} />
        {busy ? "Working…" : "Grant Access"}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={onReject}
        className="inline-flex items-center justify-center rounded-lg border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700 disabled:opacity-50"
      >
        Reject
      </button>
    </div>
  );
}

function DeleteButton({ disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label="Delete administrator"
      title="Delete administrator"
      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Trash2 size={14} />
      <span className="sm:inline">Delete</span>
    </button>
  );
}
