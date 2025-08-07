import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import SearchProduct from './components/SearchProduct';
import AddProduct from './components/AddProduct';
import Cart from './components/Cart';
import Orders from './components/Orders';

function App() {

  return (
    <>
      <nav style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <Link to="/">Product List</Link>
        <Link to="/search">Search</Link>
        <Link to="/add">Add Product</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
      </nav>

      <Routes>
        <Route path='/' element={<ProductList />} />
        <Route path='/search' element={<SearchProduct />} />
        <Route path='/add' element={<AddProduct />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/orders' element={<Orders />} />
      </Routes>
    </>
  )
}

export default App
