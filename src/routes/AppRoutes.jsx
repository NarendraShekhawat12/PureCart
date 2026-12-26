import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Categories from "../pages/Categories";
import Products from "../pages/Products";
import Customers from "../pages/Customers";
import AddCategory from "../pages/AddCategory";
import AddProduct from "../pages/AddProduct";
import AddCustomer from "../pages/AddCustomer";

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage blocked: data stays in memory only
    }
  }, [key, value]);
  return [value, setValue];
}

export default function AppRoutes() {
  const [user, setUser] = useSaved("purecart-user", null);
  const [categories, setCategories] = useSaved("purecart-categories", []);
  const [products, setProducts] = useSaved("purecart-products", []);
  const [customers, setCustomers] = useSaved("purecart-customers", []);

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  const categoryForm = (
    <AddCategory rows={categories} setRows={setCategories} />
  );
  const productForm = (
    <AddProduct rows={products} setRows={setProducts} categories={categories} />
  );
  const customerForm = <AddCustomer rows={customers} setRows={setCustomers} />;

  return (
    <Routes>
      <Route element={<Layout user={user} onLogout={() => setUser(null)} />}>
        <Route
          index
          element={
            <Dashboard
              categories={categories}
              products={products}
              customers={customers}
            />
          }
        />
        <Route
          path="categories"
          element={
            <Categories key="c" rows={categories} setRows={setCategories} />
          }
        />
        <Route path="categories/add" element={categoryForm} />
        <Route path="categories/edit/:id" element={categoryForm} />
        <Route
          path="products"
          element={<Products key="p" rows={products} setRows={setProducts} />}
        />
        <Route path="products/add" element={productForm} />
        <Route path="products/edit/:id" element={productForm} />
        <Route
          path="customers"
          element={
            <Customers key="u" rows={customers} setRows={setCustomers} />
          }
        />
        <Route path="customers/add" element={customerForm} />
        <Route path="customers/edit/:id" element={customerForm} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
