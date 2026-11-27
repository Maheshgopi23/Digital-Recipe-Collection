# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



















1. Create the Context (ProductContext.jsx)

This file holds the central products state along with the functions to add and delete items. Creating a custom hook (useProducts) makes it easier to use in other components.
jsx
import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context
const ProductContext = createContext();

// 2. Create a Provider Component
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Headphones', price: 199 },
  ]);

  // Add a new product
  const addProduct = (name, price) => {
    const newProduct = {
      id: Date.now(), // simple unique ID
      name,
      price: Number(price),
    };
    setProducts((prevProducts) => [...prevProducts, newProduct]);
  };

  // Delete a product by ID
  const deleteProduct = (id) => {
    setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

// 3. Custom hook for easy access in components
export const useProducts = () => useContext(ProductContext);
Use code with caution.

2. Component to Add a Product (AddProduct.jsx)

This component only grabs addProduct from the context to append new items to the list.
jsx
import React, { useState } from 'react';
import { useProducts } from './ProductContext';

const AddProduct = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const { addProduct } = useProducts();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    addProduct(name, price);
    setName('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h3>Add New Product</h3>
      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <button type="submit">Add Product</button>
    </form>
  );
};

export default AddProduct;
Use code with caution.

3. Component to Display & Delete Products (ProductList.jsx)

This component reads the products array to display them and calls deleteProduct when a button is clicked.
jsx
import React from 'react';
import { useProducts } from './ProductContext';

const ProductList = () => {
  const { products, deleteProduct } = useProducts();

  return (
    <div>
      <h3>Product List ({products.length})</h3>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id} style={{ marginBottom: '8px' }}>
              <strong>{product.name}</strong> - ${product.price}{' '}
              <button onClick={() => deleteProduct(product.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
Use code with caution.

4. Wrap Your App (App.jsx)

Wrap your components inside <ProductProvider> so they can all share the same state. Even if AddProduct and ProductList are nested deep inside different routes or layouts, they will stay in sync.
jsx
import React from 'react';
import { ProductProvider } from './ProductContext';
import AddProduct from './AddProduct';
import ProductList from './ProductList';

function App() {
  return (
    <ProductProvider>
      <div style={{ padding: '20px' }}>
        <h1>Store Inventory</h1>
        <AddProduct />
        <hr />
        <ProductList />
      </div>
    </ProductProvider>
  );
}

export default App;
Use code with caution.

How It Works

• Single Source of Truth: The state lives exclusively inside ProductProvider.
• Automatic Updates: Calling addProduct or deleteProduct updates the state in the provider, which automatically re-renders ProductList (or any other component consuming useProducts()) with the fresh data.
• Scalability: You can easily add more functions (like updateProduct or clearProducts) to the provider's value object and access them anywhere.
If you'd like to expand this further, let me know if you need:
Edit / Update functionality for existing productsAPI integration (fetching/saving products with Axios or fetch)Local Storage persistence so the list stays saved on page refresh
