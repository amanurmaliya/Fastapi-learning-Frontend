import { useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

export default function SearchProduct() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const { addToCart } = useCart();
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  
  const handleSearch = () => {
    axios
      .post(`${API_BASE}/api/v1/search-product`, { query })
      .then((res) => setResults(res.data));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Search Products</h2>

      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Enter product name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleSearch} style={styles.button}>
          Search
        </button>
      </div>

      <div style={styles.results}>
        {results.length === 0 ? (
          <p style={styles.empty}>No results yet. Try searching for something.</p>
        ) : (
          results.map((p) => (
            <div key={p.id} style={styles.card}>
              <h3 style={styles.productName}>{p.name}</h3>
              <p>Price: ₹{p.price}</p>
              <p>Stock: {p.stock}</p>
              <button onClick={() =>{ addToCart(p); alert(`${p.name} added to the Cart!!`)}} style={styles.addBtn}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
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
  searchBox: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    padding: '10px 15px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    minWidth: '300px',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007BFF',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  results: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '20px',
  },
  card: {
    border: '1px solid #eee',
    borderRadius: '8px',
    padding: '15px',
    backgroundColor: '#fafafa',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  },
  productName: {
    fontSize: '20px',
    marginBottom: '10px',
  },
  addBtn: {
    marginTop: '10px',
    padding: '8px 15px',
    fontSize: '14px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
};