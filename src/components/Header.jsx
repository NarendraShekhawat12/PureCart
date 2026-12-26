import { useState } from "react";
import Swal from "sweetalert2";

function savedUser() {
  try {
    return JSON.parse(localStorage.getItem("purecart-user"));
  } catch {
    return null;
  }
}

export default function Header({ setOpen, user, onLogout }) {
  const [showProfile, setShowProfile] = useState(false);
  const email = (user || savedUser())?.email || "Guest";
  const name = email.split("@")[0];
  const initial = email[0].toUpperCase();

  const logout = async () => {
    setShowProfile(false);

    const result = await Swal.fire({
      title: "Logout",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      confirmButtonColor: "#4f46e5",
      cancelButtonColor: "#64748b",
    });

    if (!result.isConfirmed) return;
    if (onLogout) return onLogout();

    localStorage.removeItem("purecart-user");
    window.location.assign("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 md:px-6">
      <button
        aria-label="Open menu"
        className="cursor-pointer text-2xl text-slate-600 md:hidden"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      <div>
        <h2 className="text-lg leading-tight font-semibold text-slate-900">
          Admin Panel
        </h2>
        <p className="hidden text-xs text-slate-500 sm:block">
          Manage your PureCart store
        </p>
      </div>

      <div className="relative ml-auto">
        <button
          aria-label="Profile"
          aria-expanded={showProfile}
          onClick={() => setShowProfile(!showProfile)}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-1 pr-3 transition hover:bg-slate-50"
        >
          <span className="grid h-8 w-8 place-items-center rounded-md bg-indigo-600 text-sm font-semibold text-white">
            {initial}
          </span>
          <span className="hidden text-sm font-medium text-slate-700 capitalize sm:block">
            {name}
          </span>
          <span className="text-[10px] text-slate-400">
            {showProfile ? "▲" : "▼"}
          </span>
        </button>

        {showProfile && (
          <>
            {/* click anywhere outside to close */}
            <div
              className="fixed inset-0"
              onClick={() => setShowProfile(false)}
            />
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="text-sm font-semibold text-slate-900 capitalize">
                  {name}
                </p>
                <p className="text-xs break-all text-slate-500">{email}</p>
              </div>
              <button
                onClick={logout}
                className="mt-2 w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
