import ItemForm from "../components/common/ItemForm";

export default function AddProduct({ categories, ...props }) {
  const fields = [
    { name: "name", label: "Product name" },
    {
      name: "category",
      label: "Category",
      options: categories.map((c) => c.name),
    },
    { name: "price", label: "Price (₹)", type: "number" },
    { name: "stock", label: "Stock", type: "number" },
  ];
  return (
    <ItemForm title="Product" path="/products" fields={fields} {...props} />
  );
}
