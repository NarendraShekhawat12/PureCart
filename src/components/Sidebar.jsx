import { NavLink } from "react-router-dom";

const links = [
  ["/", "📊 Dashboard"],
  ["/categories", "🗂️ Categories"],
  ["/products", "📦 Products"],
  ["/customers", "👥 Customers"],
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}
      <aside
        className={`${open ? "fixed inset-y-0 left-0 z-50 block" : "hidden"} w-56 shrink-0 bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-500 p-4 text-white shadow-xl md:sticky md:top-0 md:block md:h-screen`}
      >
        <h1 className="mb-6 border-b border-white/30 pb-4 text-2xl font-bold">
          🛒 PureCart
        </h1>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `mb-2 block rounded-xl px-3 py-2.5 font-medium transition ${
                isActive
                  ? "bg-white text-indigo-600 shadow-lg"
                  : "hover:translate-x-1 hover:bg-white/20"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </aside>
    </>
  );
}
