import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const PIE = ["#4f46e5", "#9333ea", "#ec4899", "#8b5cf6", "#f472b6"];
const gradient = "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500";
const card = "overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-900";
const tooltip = {
  borderRadius: 12,
  border: "none",
  color: "#111",
  boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
};

export default function Dashboard({ categories, products, customers }) {
  const stock = categories.map((c, i) => ({
    name: c.name,
    value: products
      .filter((p) => p.category === c.name)
      .reduce((sum, p) => sum + p.stock, 0),
    fill: PIE[i % PIE.length],
  }));

  const stats = [
    ["Categories", categories.length, "🗂️", "from-indigo-600 to-indigo-400"],
    ["Products", products.length, "📦", "from-purple-600 to-purple-400"],
    ["Customers", customers.length, "👥", "from-pink-600 to-pink-400"],
  ];

  return (
    <div className="space-y-5">
      <div className={`${gradient} rounded-2xl p-6 text-white shadow-lg`}>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-white/80">Here is your store at a glance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value, icon, color]) => (
          <div
            key={label}
            className={`flex items-center justify-between rounded-2xl bg-gradient-to-br ${color} p-5 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl`}
          >
            <div>
              <p className="text-white/80">{label}</p>
              <p className="text-3xl font-bold">{value}</p>
            </div>
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/20 text-2xl">
              {icon}
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className={card}>
          <h2 className={`${gradient} px-4 py-3 font-semibold text-white`}>
            Stock by product
          </h2>
          <div className="p-4">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={products}>
                <defs>
                  <linearGradient id="barColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  opacity={0.2}
                />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip
                  contentStyle={tooltip}
                  cursor={{ fill: "#9333ea", opacity: 0.1 }}
                />
                <Bar
                  dataKey="stock"
                  fill="url(#barColor)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={card}>
          <h2 className={`${gradient} px-4 py-3 font-semibold text-white`}>
            Stock by category
          </h2>
          <div className="p-4">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={stock}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                />
                <Tooltip contentStyle={tooltip} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
