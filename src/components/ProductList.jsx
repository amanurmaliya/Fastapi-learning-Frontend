import { use, useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  useEffect(() => {
    axios
      .get(`${API_BASE}/api/v1/product-list`)
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Product List</h2>

      {loading && <p style={styles.loading}>Loading... Please Wait</p>}

      {error && <p style={styles.error}>Error: {error}</p>}

      <div style={styles.grid}>
        {products.length > 0 &&
          products.map((p) => (
            <div key={p.id} style={styles.card}>
              <h3 style={styles.productName}>{p.name}</h3>
              <p style={styles.productInfo}>Price: ₹{p.price}</p>
              <p style={styles.productInfo}>Stock: {p.stock}</p>
              <button style={styles.button} onClick={() => {addToCart(p); alert(`${p.name} Added To Cart`)}}>
                Add to Cart
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: "28px",
    textAlign: "center",
    marginBottom: "30px",
    color: "#333",
  },
  loading: {
    textAlign: "center",
    fontSize: "18px",
  },
  error: {
    color: "red",
    textAlign: "center",
    fontSize: "18px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fefefe",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  productName: {
    fontSize: "20px",
    marginBottom: "10px",
    color: "#222",
  },
  productInfo: {
    margin: "5px 0",
    fontSize: "16px",
    color: "#555",
  },
  button: {
    marginTop: "10px",
    padding: "10px 16px",
    fontSize: "15px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
};
export default ProductList