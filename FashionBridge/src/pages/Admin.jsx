import { useEffect, useState } from "react";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/api";

import "../styles/Admin.css";

function Admin() {
  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    category: "Men",
    subcategory: "",
    price: "",
    image: "",
    description: "",
    stock: "",
  };

  const [form, setForm] = useState(emptyForm);

  const loadProducts = async () => {
    try {
      const response = await getProducts();

      setProducts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await updateProduct(editingId, product);

        alert("Product updated successfully.");
      } else {
        await addProduct(product);

        alert("Product added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);

      loadProducts();
    } catch (error) {
      console.error(error);

      alert("Operation failed.");
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      category: product.category,
      subcategory: product.subcategory,
      price: product.price,
      image: product.image,
      description: product.description,
      stock: product.stock,
    });
  };

  const removeProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteProduct(id);

      alert("Product deleted successfully.");

      loadProducts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Update Product" : "Add Product"}</h2>

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Men">Men</option>

          <option value="Women">Women</option>

          <option value="Kids">Kids</option>
        </select>

        <input
          name="subcategory"
          placeholder="Subcategory"
          value={form.subcategory}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          name="stock"
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          required
        />

        <button>{editingId ? "Update Product" : "Add Product"}</button>
      </form>

      <h2>Product Management</h2>

      <div className="admin-products">
        {products.map((product) => (
          <div className="admin-product" key={product.id}>
            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>Category: {product.category}</p>

            <p>Price: ₹{product.price}</p>

            <p>Stock: {product.stock}</p>

            <button onClick={() => editProduct(product)}>Edit</button>

            <button onClick={() => removeProduct(product.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
