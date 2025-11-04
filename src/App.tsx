import React, { useState } from 'react';
import { AlertBox } from './components/AlertBox/AlertBox';
import { UserProfileCard } from './components/UserProfileCard/UserProfileCard';
import { ProductDisplay } from './components/ProductDisplay/ProductDisplay';

const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://mockmind-api.uifaces.co/content/cartoon/32.jpg',
};

const product = {
  id: '1',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  imageUrl: 'https://assets.bosecreative.com/transform/cafdfbf7-a2ea-41ca-8df6-eee5b2f7752a/QCH_White_400x300_x2?io=width:816,height:667,transform:fit&io=width:816,height:667,transform:fit',
  inStock: true,
};


const App: React.FC = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);

  const handleAddToCart = (productId: string) => {
    setCartItems([...cartItems, productId]);
    setShowAlert(true);
  };

  return (
    <div className="container mt-4">
      {/* AlertBox */}
      {showAlert && (
        <AlertBox
          type="success"
          message="Product added to cart!"
          onClose={() => setShowAlert(false)}
        >
          <small className="text-muted">You can continue shopping.</small>
        </AlertBox>
      )}

      {/* card */}
      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <UserProfileCard user={user} showEmail showRole>
            <small className="text-muted">Last login: 2 hours ago</small>
          </UserProfileCard>
        </div>

        <div className="col-md-6 mb-4">
          <ProductDisplay
            product={product}
            showDescription
            showStockStatus
            onAddToCart={handleAddToCart}
          >
            <small className="text-muted">Free shipping available</small>
          </ProductDisplay>
        </div>
      </div>

      {/* shipping card */}
      <div className="mt-4">
        <h5>Cart Items:</h5>
        {cartItems.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <ul>
            {cartItems.map((id) => (
              <li key={id}>Product ID: {id}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;