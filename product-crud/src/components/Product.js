import React, { useState } from "react";

const Product = () => {
  const [productId, setProductId] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const saveProduct = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      // Update existing product
      const updatedProducts = products.map((prod, i) =>
        i === editIndex ? { productId, productName, price, category } : prod
      );
      setProducts(updatedProducts);
      setEditIndex(null);
    } else {
      // Add new product
      const newProduct = { productId, productName, price, category };
      setProducts([...products, newProduct]);
    }

    // Clear form
    setProductId("");
    setProductName("");
    setPrice("");
    setCategory("");
  };

  const deleteProduct = (index) => {
    const updatedProducts = products.filter((_, i) => i !== index);
    setProducts(updatedProducts);
  };

  const editProduct = (index) => {
    const product = products[index];
    setProductId(product.productId);
    setProductName(product.productName);
    setPrice(product.price);
    setCategory(product.category);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1 style={{ color: "green" }}>Product Management System</h1>
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h2>{editIndex !== null ? "Edit Product" : "Add Product"}</h2>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Product Id</label>
                  <input
                    type="text"
                    className="form-control"
                    value={productId}
                    required
                    onChange={(e) => setProductId(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Product Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={productName}
                    required
                    onChange={(e) => setProductName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Price</label>
                  <input
                    type="number"
                    className="form-control"
                    value={price}
                    required
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    className="form-control"
                    value={category}
                    required
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Food">Food</option>
                    <option value="Books">Books</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <button className="btn btn-success" onClick={saveProduct}>
                  {editIndex !== null ? "Update" : "Save"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h1>Product List</h1>
            </div>
            <div className="card-body">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod, index) => (
                    <tr key={index}>
                      <td>{prod.productId}</td>
                      <td>{prod.productName}</td>
                      <td>{prod.price}</td>
                      <td>{prod.category}</td>
                      <td>
                        <button
                          className="btn btn-primary me-2"
                          onClick={() => editProduct(index)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteProduct(index)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No products added yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
