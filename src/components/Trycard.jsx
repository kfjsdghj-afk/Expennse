import React, { useState } from 'react';
// import Card from './Card';

const Trycard = () => {
  const [cart, setCart] = useState({});
  const [products, setProducts] = useState([
    { id: 1, title: 'Product 1', price: 100, thumbnail: 'product1.jpg' },
    { id: 2, title: 'Product 2', price: 200, thumbnail: 'product2.jpg' },
    { id: 3, title: 'Product 3', price: 300, thumbnail: 'product3.jpg' },
  ]);

  const handleAddToCart = (product) => {
    if (cart[product.id]) {
      setCart({ ...cart, [product.id]: cart[product.id] + 1 });
    } else {
      setCart({ ...cart, [product.id]: 1 });
    }
  };

  return (
    <div>
      <h1>Products</h1>
      {products.map((product) => (
        <Card key={product.id} product={product} handleAddToCart={handleAddToCart} />
      ))}
      <h1>Cart</h1>
      {Object.keys(cart).map((productId) => (
        <div key={productId}>
          <p>Product {productId} - Quantity: {cart[productId]}</p>
        </div>
      ))}
    </div>
  );
};

export default Trycard;
