import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Swal from "sweetalert2";

const PER_PAGE = 5;
const gradient = "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500";
const button =
  "inline-block cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium text-white shadow transition hover:-translate-y-0.5 hover:shadow-md active:scale-95";
const pageButton =
  "cursor-pointer rounded-lg border border-purple-200 px-3 py-1.5 text-sm font-medium transition hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:hover:bg-gray-800";

export default function CrudTable({ title, fields, rows, setRows }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "");
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(rows.length / PER_PAGE));

  const current = Math.min(page, totalPages);
  const start = (current - 1) * PER_PAGE;
  const visibleRows = rows.slice(start, start + PER_PAGE);

  const remove = (row) => {
    if (
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: "Deleted!",
            text: `${row.name} has been deleted.`,
            icon: "success",
          });

          setRows(rows.filter((r) => r.id !== row.id));
        }
      })
    );
  };

  return (
    <div className="-m-4 flex flex-1 flex-col bg-white md:-m-6 dark:bg-gray-900">
      <div className="flex items-center justify-between gap-3 border-b border-purple-100 bg-purple-50 px-6 py-5 dark:border-gray-700 dark:bg-gray-800">
        <div>
          <h1 className="text-2xl font-bold text-indigo-700 dark:text-purple-300">
            {title}
          </h1>
          <p className="text-gray-500  dark:text-gray-400">
            Total: {rows.length}
          </p>
        </div>
        <Link
          to={`${path}/add`}
          className={`${gradient} rounded-xl px-4 py-2 font-semibold text-white shadow transition hover:scale-105`}
        >
          + Add New
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b-2 border-purple-200 bg-white text-indigo-700 dark:border-gray-700 dark:bg-gray-900 dark:text-purple-300">
            <tr>
              {fields.map((f) => (
                <th key={f.name} className="px-6 py-3">
                  {f.label}
                </th>
              ))}
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-gray-100 transition hover:bg-purple-50 dark:border-gray-800 dark:hover:bg-gray-800"
              >
                {fields.map((f) => (
                  <td key={f.name} className="px-6 py-3">
                    {row[f.name]}
                  </td>
                ))}
                <td className="px-6 py-3 text-right whitespace-nowrap">
                  <Link
                    to={`${path}/edit/${row.id}`}
                    className={`${button} mr-2 bg-indigo-600 hover:bg-indigo-700`}
                  >
                    ✏️ Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(row)}
                    className={`${button} bg-red-500 hover:bg-red-600`}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && (
          <p className="p-6 text-center text-gray-500">
            No records yet. Click "Add New" to create one.
          </p>
        )}
      </div>

      {rows.length > 0 && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-purple-100 px-6 py-4 dark:border-gray-700">
          <p className="text-sm text-gray-500">
            Showing {start + 1} to {start + visibleRows.length} of {rows.length}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className={pageButton}
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              ← Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setPage(n)}
                className={
                  n === current
                    ? `${gradient} rounded-lg px-3 py-1.5 text-sm font-medium text-white shadow`
                    : pageButton
                }
              >
                {n}
              </button>
            ))}

            <button
              type="button"
              className={pageButton}
              disabled={current === totalPages}
              onClick={() => setPage(current + 1)}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
