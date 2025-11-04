# Component Library

This is a simple reusable React component library built with **TypeScript** and **Bootstrap**.  
It contains three main components:

- `AlertBox` — display alerts with customizable types and messages.
- `UserProfileCard` — show user information with optional sections and edit button.
- `ProductDisplay` — display product information with configurable options and Add to Cart functionality.

---
## Components Usage

### AlertBox
```tsx
<AlertBox
  type="success"
  message="Profile updated successfully!"
  onClose={() => console.log('Alert closed')}
>
  <p className="text-sm">You can now continue using the application.</p>
</AlertBox>
```
### UserProfileCard

```tsx
<UserProfileCard
  user={{ id: '1', name: 'John Doe', email: 'john.doe@example.com', role: 'Engineer' }}
  showEmail={true}
  showRole={true}
  onEdit={(userId) => console.log(`Editing user ${userId}`)}
>
  <div className="text-sm text-muted">Last login: 2 hours ago</div>
</UserProfileCard>
```
### ProductDisplay
```tsx
<ProductDisplay
  product={{ id: '1', name: 'Headphones', price: 199.99, description: 'High-quality headphones', inStock: true }}
  showDescription={true}
  showStockStatus={true}
  onAddToCart={(productId) => console.log(`Added product ${productId} to cart`)}
>
  <div className="text-sm text-muted">Free shipping available</div>
</ProductDisplay>
```