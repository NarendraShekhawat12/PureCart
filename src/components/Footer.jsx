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
    <footer className="border-t border-slate-200 bg-white px-4 py-4 text-sm text-slate-500 md:px-6">
      <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-slate-900">PureCart</span>. All
          rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${email}`}
            className="break-all transition hover:text-indigo-600"
          >
            {email}
          </a>
          <a
            href={`tel:${MOBILE.replace(/\s/g, "")}`}
            className="transition hover:text-indigo-600"
          >
            {MOBILE}
          </a>
        </div>
      </div>
    </footer>
  );
}
