// src/pages/AdminDashboard.jsx
import React, { useState } from 'react';

// --- Styling Constants ---
const PRIMARY_BLUE = 'var(--gold)';
const CARD_BORDER = '1px solid #e0e0e0';
const DEFAULT_PRODUCT_IMAGE = 'https://via.placeholder.com/150'; 

// --- Common Style Objects ---
const styles = {
    container: {
        maxWidth: '1000px', 
        margin: '0 auto', 
        padding: '30px', 
        backgroundColor: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        boxShadow: 'var(--shadow)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border)', 
        paddingBottom: '15px', 
        marginBottom: '25px',
    },
    title: {
        color: 'var(--gold)', 
        fontSize: '2rem',
        margin: 0,
    },
    logoutButton: {
        backgroundColor: '#dc3545', 
        color: 'white',
        padding: '10px 15px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'background-color 0.2s',
    },
    buttonGroup: {
        display: 'flex',
        gap: '15px',
        marginBottom: '30px',
        padding: '15px',
        backgroundColor: 'var(--surface)',
        borderRadius: '6px',
        border: '1px solid var(--border)',
    },
    actionButton: {
        padding: '12px 20px',
        backgroundColor: '#6c757d', // Default gray
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1rem',
        flexGrow: 1,
        transition: 'background-color 0.2s',
    },
    activeButton: {
        backgroundColor: PRIMARY_BLUE,
    },
    cancelButton: {
        backgroundColor: '#ffc107',
        color: 'black',
        padding: '12px 20px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1.1rem',
        marginTop: '10px',
        marginLeft: '10px',
        transition: 'background-color 0.2s',
    }
}

// Initial state for a new/cleared product
const initialNewProductState = {
    name: '',
    price: '',
    category: '',
    imageUrl: '',
    description: '',
};

function AdminDashboard({ onLogout, products, setProducts, setCurrentPage }) {
    const [view, setView] = useState('products');
    
    // 🌟 UPDATED: State holds form data, initialized to the default structure
    const [newProduct, setNewProduct] = useState(initialNewProductState);
    
    // 🌟 ADDED: State to track if we are editing (holds the ID of the product being edited)
    const [editingProduct, setEditingProduct] = useState(null); 
    
    const [message, setMessage] = useState('');

    const categories = [...new Set(products.map(p => p.category))]; 
    const defaultCategory = categories[0] || '';

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        
        let newValue = value;

        if (name === 'price') {
            // Ensure price is stored as a number (or empty string if input is cleared)
            const numValue = parseFloat(value);
            newValue = isNaN(numValue) ? '' : numValue;
        } else if (name === 'imageUrl' && files && files[0]) {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewProduct(prev => ({
                    ...prev,
                    imageUrl: reader.result,
                }));
            };
            reader.readAsDataURL(file);
            return;
        }

        setNewProduct(prev => ({
            ...prev,
            [name]: newValue,
        }));
    };

    // ----------------------------------------------------
    // 🌟 ADDED: Logic to start editing a product
    const handleStartEdit = (product) => {
        // Set the form state to the product's current values
        setNewProduct({
            name: product.name,
            price: product.price,
            category: product.category,
            // Use imagePath from product, but name the state 'imageUrl' for input consistency
            imageUrl: product.imagePath, 
            description: product.description,
        });
        // Set the editing ID to switch the form to Edit mode
        setEditingProduct(product.id);
        setMessage(`Editing product ID: ${product.id}`);
    };

    // 🌟 ADDED: Logic to cancel editing
    const handleCancelEdit = () => {
        setEditingProduct(null);
        setNewProduct(initialNewProductState);
        setMessage('Edit cancelled. Ready to add a new product.');
    };

    // ----------------------------------------------------
    // 🌟 MODIFIED: Unified Add/Edit handler
    const handleAddOrEditProduct = (e) => {
        e.preventDefault();

        // Basic validation
        if (!newProduct.name || !newProduct.price || !newProduct.category || !newProduct.description) {
            setMessage('Error: All fields (Name, Price, Category, Description) must be filled.');
            return;
        }

        const baseProduct = {
            name: newProduct.name,
            price: parseFloat(newProduct.price), // Ensure price is number for storage
            category: newProduct.category,
            imagePath: newProduct.imageUrl || DEFAULT_PRODUCT_IMAGE, 
            description: newProduct.description,
        };

        if (editingProduct) {
            // --- EDIT LOGIC ---
            setProducts(prevProducts => prevProducts.map(p =>
                p.id === editingProduct
                    ? { ...p, ...baseProduct } // Update matching product
                    : p
            ));
            setMessage(`Success! Product '${baseProduct.name}' (ID: ${editingProduct}) updated.`);
            setEditingProduct(null); // Exit edit mode
        } else {
            // --- ADD LOGIC ---
            const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
            const productToAdd = {
                id: newId,
                ...baseProduct
            };
            setProducts(prevProducts => [...prevProducts, productToAdd]);
            setMessage(`Success! '${productToAdd.name}' (ID: ${newId}) added.`);
        }

        // Reset the form state
        setNewProduct(initialNewProductState); 
    };

    // Delete Product Function remains the same
    const handleDeleteProduct = (idToDelete) => {
        setProducts(prevProducts => prevProducts.filter(product => product.id !== idToDelete));
        setMessage(`Product (ID: ${idToDelete}) deleted.`);
    };

    const handleManageOrdersClick = () => {
        setCurrentPage('admin-orders');
    }
    
    // --- Render Product Management View ---
    const renderProductManagement = () => (
        <>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-muted)' }}>
                {editingProduct ? `✏️ Edit Product (ID: ${editingProduct})` : '➕ Add New Product'}
            </h2>
            <form onSubmit={handleAddOrEditProduct} style={{ display: 'grid', gap: '20px' }}>
                
                {/* Product Name */}
                <div style={{ display: 'flex', flexDirection: 'column', color: 'var(--text)' }}>
                    <label htmlFor="name" style={{ marginBottom: '5px', fontWeight: 'bold' }}>Product Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={newProduct.name}
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '4px' }}
                        required
                    />
                </div>

                {/* Price */}
                <div style={{ display: 'flex', flexDirection: 'column', color: 'var(--text)' }}>
                    <label htmlFor="price" style={{ marginBottom: '5px', fontWeight: 'bold' }}>Price ($):</label>
                    <input
                        type="number"
                        name="price"
                        // Ensure price is displayed as a string if it's currently an empty string or number
                        value={newProduct.price} 
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '4px' }}
                        step="0.01"
                        required
                    />
                </div>
                
                {/* Description Textarea */}
                <div style={{ display: 'flex', flexDirection: 'column', color: 'var(--text)' }}>
                    <label htmlFor="description" style={{ marginBottom: '5px', fontWeight: 'bold' }}>Description:</label>
                    <textarea
                        name="description"
                        value={newProduct.description}
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '4px', minHeight: '100px', resize: 'vertical' }}
                        required
                    />
                </div>
                
                {/* Image File Input */}
                <div style={{ display: 'flex', flexDirection: 'column', color: 'var(--text)' }}>
                    <label htmlFor="imageUrl" style={{ marginBottom: '5px', fontWeight: 'bold' }}>Product Image (Upload):</label>
                    <input
                        type="file" 
                        accept="image/*" 
                        name="imageUrl"
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '4px' }}
                        // Only require image on ADD, not on EDIT unless they choose a new file
                        required={!editingProduct && !newProduct.imageUrl} 
                    />
                     {newProduct.imageUrl && (
                        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src={newProduct.imageUrl} alt="Preview" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                            <small style={{ color: 'var(--text-muted)' }}>Current Image Preview (Upload a new file to change)</small>
                        </div>
                    )}
                </div>
                
                {/* Category Dropdown */}
                <div style={{ display: 'flex', flexDirection: 'column', color: 'var(--text)' }}>
                    <label htmlFor="category" style={{ marginBottom: '5px', fontWeight: 'bold' }}>Category:</label>
                    <select
                        name="category"
                        value={newProduct.category}
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '4px' }}
                        required
                    >
                        <option value="" disabled>Select Category</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                        type="submit"
                        style={{
                            ...styles.actionButton,
                            backgroundColor: editingProduct ? '#007bff' : PRIMARY_BLUE, // Use different color for edit save
                            flexGrow: 1,
                        }}
                    >
                        {editingProduct ? 'Save Changes' : 'Add Product'}
                    </button>
                    {editingProduct && (
                        <button
                            type="button"
                            onClick={handleCancelEdit}
                            style={{...styles.cancelButton, flexGrow: 1}}
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>
            </form>
            
            {/* View/Delete/Edit Products Table */}
            <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-muted)', marginTop: '40px' }}>Current Products ({products.length})</h2>
            <div style={{ overflowX: 'auto' }}>
               <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
    <thead>
        <tr style={{ backgroundColor: '#f2f2f2', color: 'var(--text)' }}>
            <th style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'left' }}>ID</th>
            <th style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'left' }}>Image</th> 
            <th style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'left' }}>Category</th>
            <th style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'left' }}>Price</th>
            <th style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'left' }}>Actions</th>
        </tr>
    </thead>
    <tbody>
        {products.length === 0 ? (
            <tr>
                <td colSpan="6" style={{ padding: '12px', border: '1px solid var(--border)', textAlign: 'center', color: '#777' }}>No products found. Add some above!</td>
            </tr>
        ) : (
            products.map(product => (
                <tr key={product.id} style={{ color: 'var(--text)' }}>
                    <td style={{ padding: '12px', border: '1px solid var(--border)' }}>{product.id}</td>
                    <td style={{ padding: '12px', border: '1px solid var(--border)' }}>
                        <img 
                            src={product.imagePath || DEFAULT_PRODUCT_IMAGE} 
                            alt={product.name} 
                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} 
                        />
                    </td>
                    <td style={{ padding: '12px', border: '1px solid var(--border)' }}>{product.name}</td>
                    <td style={{ padding: '12px', border: '1px solid var(--border)' }}>{product.category}</td>
                    <td style={{ padding: '12px', border: '1px solid var(--border)' }}>${(product.price || 0).toFixed(2)}</td>
                    <td style={{ padding: '12px', border: '1px solid var(--border)', display: 'flex', gap: '8px' }}>
                        {/* 🌟 ADDED: Edit Button */}
                        <button 
                            onClick={() => handleStartEdit(product)}
                            style={{
                                backgroundColor: PRIMARY_BLUE,
                                color: 'white',
                                padding: '8px 12px',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                            // Disable edit button if already editing this product
                            disabled={editingProduct === product.id} 
                        >
                            Edit
                        </button>
                        <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            style={{
                                backgroundColor: '#dc3545',
                                color: 'white',
                                padding: '8px 12px',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            Delete
                        </button>
                    </td>
                </tr>
            ))
        )}
    </tbody>
</table>
            </div>
        </>
    );

    // --- Main Render ---
    return (
        <div style={{ minHeight: "calc(100vh - 70px)", background: "var(--obsidian)", padding: "40px" }}>
        <div style={{...styles.container, maxWidth: "1100px", margin: "0 auto"}}>
            <div style={styles.header}>
                <h1 style={styles.title}>
                    Admin Dashboard 🛡️
                </h1>
                <button onClick={onLogout} style={styles.logoutButton}>
                    Logout
                </button>
            </div>

            {/* --- Navigation Buttons --- */}
            <div style={styles.buttonGroup}>
                <button 
                    onClick={() => setView('products')} 
                    style={{...styles.actionButton, ...(view === 'products' ? styles.activeButton : {})}}
                >
                    🛒 Product Management
                </button>
                <button 
                    onClick={handleManageOrdersClick} 
                    style={{...styles.actionButton, ...(view === 'orders' ? styles.activeButton : {})} }
                >
                    📦 Order Management
                </button>
            </div>
            {/* --------------------------------- */}
            
            {message && (
                <p style={{ padding: '10px', backgroundColor: message.startsWith('Error') ? '#f8d7da' : '#d4edda', color: message.startsWith('Error') ? '#721c24' : '#155724', border: '1px solid', borderRadius: '4px', marginBottom: '20px' }}>
                    {message}
                </p>
            )}
            
            {/* Conditional Rendering based on View State */}
            {view === 'products' && renderProductManagement()}

        </div>
        </div>
    );
}

export default AdminDashboard