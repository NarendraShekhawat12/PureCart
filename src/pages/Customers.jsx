import CrudTable from "../components/common/CrudTable";

const fields = [
  { name: "name", label: "Name" },
  { name: "city", label: "City" },
];

export default function Customers(props) {
  return <CrudTable title="Customers" fields={fields} {...props} />;
}
