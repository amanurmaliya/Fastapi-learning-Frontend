import { useState } from 'react';
import axios from 'axios';

export default function AddProduct() {
  const [form, setForm] = useState({ name: '', price: '', description: '', stock: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const handleSubmit = () => {
    axios.post(`${API_BASE}/api/v1/add-product`, {
      name: form.name,
      price: parseFloat(form.price),
      description: form.description,
      stock: parseInt(form.stock),
    }).then(() => {
        setForm({ name: '', price: '', description: '', stock: '' })
        alert('Product added!')})
        .catch((error) => alert(`Failed due TO---> ${error}`));
    }

   return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add Product</h2>
      <div style={styles.formGroup}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          style={styles.input}
        />
        <button onClick={handleSubmit} style={styles.button}>Add Product</button>
      </div>
    </div>
  );
}


const styles = {
  container: {
    maxWidth: '400px',
    margin: '40px auto',
    padding: '30px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    backgroundColor: '#fafafa',
    fontFamily: 'sans-serif',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '24px',
    color: '#333',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    outlineColor: '#4f46e5',
  },
  button: {
    marginTop: '10px',
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  }
};