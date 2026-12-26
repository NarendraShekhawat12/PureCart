import ItemForm from "../components/common/ItemForm";

const fields = [
  { name: "name", label: "Name" },
  { name: "city", label: "City" },
];

export default function AddCustomer(props) {
  return (
    <ItemForm title="Customer" path="/customers" fields={fields} {...props} />
  );
}
