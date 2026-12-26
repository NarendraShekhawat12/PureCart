import CrudTable from "../components/common/CrudTable";

const fields = [
  { name: "name", label: "Product name" },
  { name: "category", label: "Category" },
  { name: "price", label: "Price (₹)", type: "number" },
  { name: "stock", label: "Stock", type: "number" },
];

export default function Products(props) {
  return <CrudTable title="Products" fields={fields} {...props} />;
}
