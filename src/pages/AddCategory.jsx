import ItemForm from "../components/common/ItemForm";

const fields = [{ name: "name", label: "Category name" }];

export default function AddCategory(props) {
  return (
    <ItemForm title="Category" path="/categories" fields={fields} {...props} />
  );
}
