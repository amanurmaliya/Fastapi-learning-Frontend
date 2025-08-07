import { useCart } from '../context/CartContext';
import axios from 'axios';

export default function Cart() {
  const { cart, clearCart } = useCart();
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  const handlePlaceOrder = () => {
    if(total===0) {
        alert("Kindly Add The Products to Place Order");
        return;
    }
    const productIds = cart.map((p) => p.id);
    const API_BASE = import.meta.env.VITE_API_BASE_URL;
    axios
      .post(`${API_BASE}/api/v1/orders`, { products: productIds, total })
      .then(() => {
        alert('Order placed!');
        clearCart();
      });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Cart</h2>

      {cart.length === 0 ? (
        <p style={styles.empty}>Your cart is empty.</p>
      ) : (
        <div style={styles.grid}>
          {cart.map((item, i) => (
            <div key={i} style={styles.card}>
              <h4 style={styles.productName}>{item.name}</h4>
              <p style={styles.productInfo}>₹{item.price}</p>
            </div>
          ))}
        </div>
      )}

      <h2 style={styles.total}>Total: ₹{total}</h2>

      <button style={styles.button} onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
}


const styles = {
  container: {
    maxWidth: "800px",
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
  empty: {
    fontSize: "18px",
    textAlign: "center",
    color: "#888",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#f9f9f9",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
  },
  productName: {
    fontSize: "18px",
    marginBottom: "10px",
    color: "#222",
  },
  productInfo: {
    fontSize: "16px",
    color: "#555",
  },
  total: {
    textAlign: "right",
    fontSize: "22px",
    marginTop: "30px",
    marginBottom: "20px",
    color: "#444",
  },
  button: {
    display: "block",
    margin: "0 auto",
    padding: "12px 20px",
    fontSize: "16px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
};