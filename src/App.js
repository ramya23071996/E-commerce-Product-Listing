import React from 'react';
import ProductList from './component/ProductList';


const products = [
  {
    title: 'Wireless Mouse',
    price: 799,
    isAvailable: true,
    discount: 10,
    image: '<img src="/download.jpg" alt="Wireless Mouse" />'
  },
  {
    title: 'Bluetooth Speaker',
    price: 1499,
    isAvailable: false,
    image: ''
  },
  {
    title: 'Laptop Stand',
    price: 999,
    isAvailable: true,
    discount: 5,
    image: 'https://via.placeholder.com/150'
  }
];

function App() {
  return (
    <div className="App">
      <h1>Product Listings</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;