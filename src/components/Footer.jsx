const MOBILE = "+91 9772030306";

function savedUser() {
  try {
    return JSON.parse(localStorage.getItem("purecart-user"));
  } catch {
    return null;
  }
}

export default function Footer({ user }) {
  const email = (user || savedUser())?.email || "Guest";

  return (
    <footer className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-4 py-5 text-sm text-white md:px-6">
      <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row">
        <div>
          <p className="text-lg font-bold">🛒 PureCart</p>
          <p className="text-white/80">Manage your store with ease</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <a
            href={`mailto:${email}`}
            className="rounded-full bg-white/20 px-4 py-1.5 break-all transition hover:bg-white/30"
          >
            ✉️ {email}
          </a>
          <a
            href={`tel:${MOBILE.replace(/\s/g, "")}`}
            className="rounded-full bg-white/20 px-4 py-1.5 transition hover:bg-white/30"
          >
            📞 {MOBILE}
          </a>
        </div>
      </div>

      <p className="mt-4 border-t border-white/30 pt-3 text-center text-white/80">
        © {new Date().getFullYear()} PureCart. All rights reserved.
      </p>
    </footer>
  );
}
