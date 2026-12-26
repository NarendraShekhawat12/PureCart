import CrudTable from "../components/common/CrudTable";

const fields = [{ name: "name", label: "Category name" }];

export default function Categories(props) {
  return <CrudTable title="Categories" fields={fields} {...props} />;
}
