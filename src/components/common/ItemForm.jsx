import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

const gradient = "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500";
const box =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-300 dark:border-gray-700 dark:bg-gray-800";

export default function ItemForm({ title, path, fields, rows, setRows }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = rows.find((r) => String(r.id) === id);
  const [form, setForm] = useState(existing ?? {});

  const save = (e) => {
    e.preventDefault();
    const item = { ...form };
    fields.forEach((f) => {
      if (f.type === "number") item[f.name] = Number(item[f.name]);
    });

    Swal.fire({
      icon: "success",
      title: "Success!",
      text: existing ? "Updated successfully" : "Added successfully",
      showConfirmButton: false,
      timer: 1500,
    });
    setRows(
      existing
        ? rows.map((r) => (r.id === existing.id ? item : r))
        : [...rows, { ...item, id: Date.now() }],
    );
    navigate(path);
  };

  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-900">
      <div className={`${gradient} p-5 text-white`}>
        <h1 className="text-2xl font-bold">
          {existing ? "Edit" : "Add"} {title}
        </h1>
        <p className="text-white/80">Fill in the details below</p>
      </div>

      <form onSubmit={save} className="space-y-4 p-5">
        {fields.map((f) => {
          const props = {
            required: true,
            className: box,
            value: form[f.name] ?? "",
            onChange: (e) => setForm({ ...form, [f.name]: e.target.value }),
          };
          return (
            <label key={f.name} className="block">
              <span className="mb-1 block text-sm font-medium">{f.label}</span>
              {f.options ? (
                <select {...props}>
                  <option value="">Select</option>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  {...props}
                  type={f.type || "text"}
                  min="0"
                  placeholder={`Enter ${f.label.toLowerCase()}`}
                />
              )}
            </label>
          );
        })}

        <div className="flex justify-end gap-3 pt-2">
          <Link
            to={path}
            className="rounded-xl border border-gray-300 px-5 py-2 font-medium transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className={`${gradient} cursor-pointer rounded-xl px-6 py-2 font-medium text-white shadow transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95`}
          >
            {existing ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
