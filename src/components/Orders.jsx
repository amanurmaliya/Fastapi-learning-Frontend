import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    axios.get(`${API_BASE}/api/v1/orders`).then((res) => setOrders(res.data));
  }, []);

  
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>All Orders</h2>

      {orders.length === 0 ? (
        <p style={styles.empty}>No orders placed yet.</p>
      ) : (
        <div style={styles.grid}>
          {orders.map((o, i) => (
            <div key={i} style={styles.card}>
              <h4 style={styles.orderTitle}>Order #{i + 1}</h4>
              <p style={styles.orderDetail}>Total: ₹{o.total}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '20px',
    fontFamily: 'sans-serif',
  },
  heading: {
    fontSize: '28px',
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
  },
  empty: {
    fontSize: '18px',
    textAlign: 'center',
    color: '#888',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: '#f9f9f9',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
  },
  orderTitle: {
    fontSize: '20px',
    marginBottom: '10px',
    color: '#222',
  },
  orderDetail: {
    fontSize: '16px',
    color: '#555',
  },
};