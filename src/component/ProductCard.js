import React from 'react';

const ProductCard = ({ title, price, isAvailable, discount = 0, image }) => {
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />
      <h2>{title}</h2>
      <p>Price: ₹{price}</p>
      {discount > 0 && <p>Discount: {discount}%</p>}
      {!isAvailable && <p style={{ color: 'red' }}>Out of Stock</p>}
    </div>
  );
};

export default ProductCard;