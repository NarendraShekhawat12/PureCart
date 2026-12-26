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

  const logout = () => {
    if (
      Swal.fire({
        title: "Logout",
        text: "Are you sure you want to logout?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
      }).then((result) => {
        if (result.isConfirmed) {
          if (onLogout) return onLogout();
          localStorage.removeItem("purecart-user");
          window.location.assign("/login");
        }
      })
    );
  };

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-4 py-3 text-white shadow-lg md:px-6">
      <button
        aria-label="Open menu"
        className="cursor-pointer text-2xl md:hidden"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      <div>
        <h2 className="text-lg leading-tight font-bold">Admin Panel</h2>
        <p className="hidden text-xs text-white/80 sm:block">
          Manage your PureCart store
        </p>
      </div>

      <div className="relative ml-auto">
        <button
          aria-label="Profile"
          aria-expanded={showProfile}
          onClick={() => setShowProfile(!showProfile)}
          className="flex cursor-pointer items-center gap-2 rounded-full bg-white/20 p-1 pr-3 transition hover:bg-white/30"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-bold text-indigo-600">
            {initial}
          </span>
          <span className="hidden text-sm font-medium capitalize sm:block">
            {name}
          </span>
          <span className="text-xs">{showProfile ? "▲" : "▼"}</span>
        </button>

        {showProfile && (
          <>
            {/* click anywhere outside to close */}
            <div
              className="fixed inset-0"
              onClick={() => setShowProfile(false)}
            />
            <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl bg-white text-center text-gray-800 shadow-2xl ring-1 ring-black/10">
              <div className="bg-gradient-to-r from-indigo-600 to-pink-500 py-4">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-2xl font-bold text-indigo-600">
                  {initial}
                </span>
              </div>
              <div className="p-4">
                <p className="font-semibold capitalize">{name}</p>
                <p className="mb-4 text-sm break-all text-gray-500">{email}</p>
                <button
                  onClick={logout}
                  className="w-full cursor-pointer rounded-lg bg-red-500 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
