import React from 'react';
import { type ProductDisplayProps } from '../../types';

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = true,
  showStockStatus = true,
  onAddToCart,
  children,
}) => {
  return (
    <div className="card" style={{ width: '18rem' }}>
      {product.imageUrl && <img src={product.imageUrl} className="card-img-top" alt={product.name} />}
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">${product.price.toFixed(2)}</p>
        {showDescription && <p className="card-text">{product.description}</p>}
        {showStockStatus && <p className="card-text">{product.inStock ? 'In Stock' : 'Out of Stock'}</p>}
        {onAddToCart && (
          <button className="btn btn-success" onClick={() => onAddToCart(product.id)}>
            Add to Cart
          </button>
        )}
        {children}
      </div>
    </div>
  );
};