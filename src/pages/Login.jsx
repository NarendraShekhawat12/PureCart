import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (email === "admin@purecart.com" && password === "admin123") {
      onLogin({ email });
    } else {
      setError("Wrong email or password");
    }
  };

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

  return (
    <div className="grid min-h-screen place-items-center bg-linear-to-br from-indigo-600 to-gray-900 p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 text-gray-800 shadow-xl"
      >
        <h1 className="text-center text-2xl font-bold">🛒 PureCart</h1>
        <input
          className={input}
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className={input}
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="w-full cursor-pointer rounded-lg bg-indigo-600 py-2 text-white hover:bg-indigo-700">
          Login
        </button>
        <p className="text-center text-xs text-gray-500">
          Demo: admin@purecart.com / admin123
        </p>
      </form>
    </div>
  );
}
