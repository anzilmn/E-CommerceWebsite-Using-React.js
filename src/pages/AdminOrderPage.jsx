// src/pages/AdminOrderPage.jsx
import React, { useState } from 'react';

const statuses = ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
const PRIMARY_BLUE = 'var(--gold)';

const styles = {
    container: {
        padding: '30px',
        maxWidth: '1400px', // Increased width to fit the new column
        margin: '0 auto',
        backgroundColor: 'var(--card)',
        borderRadius: '8px',
        boxShadow: 'var(--shadow)',
    },
    header: {
        color: 'var(--text)',
        marginBottom: '25px',
        borderBottom: '1px solid var(--border)',
        paddingBottom: '10px',
        fontSize: '2rem',
    },
    backButton: {
        marginBottom: '20px', 
        padding: '10px 15px', 
        backgroundColor: 'var(--surface)', 
        border: '1px solid var(--border)', 
        borderRadius: '4px', 
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        fontWeight: 'bold',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: 'var(--card)',
    },
    th: {
        borderBottom: '1px solid var(--border-accent)',
        padding: '12px 15px',
        textAlign: 'left',
        backgroundColor: '#e9f5ff',
        color: PRIMARY_BLUE,
        fontWeight: '700',
        fontSize: '1rem',
    },
    td: {
        borderBottom: '1px solid #eee',
        padding: '12px 15px',
        verticalAlign: 'top',
        fontSize: '0.9rem',
        color: 'var(--text)'
    },
    // Style for displaying product info
    productItem: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '8px',
        paddingBottom: '8px',
        borderBottom: '1px dotted #e0e0e0',
    },
    productImage: {
        width: '40px',
        height: '40px',
        marginRight: '10px',
        objectFit: 'cover',
        borderRadius: '4px',
        border: '1px solid #ddd',
    },
    productName: {
        fontSize: '0.9rem',
        color: 'var(--text-muted)',
        margin: '0',
    },
    statusSelect: {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc',
        minWidth: '150px',
        backgroundColor: '#f9f9f9',
        cursor: 'pointer',
    },
    saveButton: {
        padding: '8px 12px',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        marginLeft: '10px',
        transition: 'background-color 0.2s',
    }
};

const getStatusForOrder = (order) => {
    if (order.deliveredDate) return 'Delivered';
    if (order.outForDeliveryDate) return 'Out for Delivery';
    if (order.shippedDate) return 'Shipped';
    if (order.processingDate) return 'Processing';
    if (order.placedDate) return 'Placed';
    return 'Unknown';
};

const dateOptions = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' };

function AdminOrderPage({ orders, users, onUpdateOrderStatus, onGoBack }) {
    const [statusUpdates, setStatusUpdates] = useState({});

    // Function to get user name
    const getUserName = (userId) => {
        const user = users.find(u => u.id === userId);
        return user ? user.name : `Unknown User (${userId})`;
    };

    // Handle status change in the dropdown
    const handleStatusChange = (orderId, newStatus) => {
        setStatusUpdates(prev => ({
            ...prev,
            [orderId]: newStatus
        }));
    };

    // Handle saving the status update
    const handleSaveStatus = (order) => {
        const newStatus = statusUpdates[order.id];
        if (newStatus) {
            onUpdateOrderStatus(order.id, newStatus);
            // Clear the temporary update state for this order after saving
            setStatusUpdates(prev => {
                const newState = { ...prev };
                delete newState[order.id];
                return newState;
            });
            // Using a simple alert for feedback
            alert(`Order #${order.id} status updated to: ${newStatus}`);
        }
    };
    
    // Reverse the orders to show the newest at the top
    const sortedOrders = [...orders].sort((a, b) => b.date - a.date);

    return (
        <div style={{ minHeight: "calc(100vh - 70px)", background: "var(--obsidian)", padding: "40px" }}>
        <div style={{...styles.container, maxWidth: "1400px", margin: "0 auto"}}>
            <button 
                onClick={onGoBack} 
                style={styles.backButton}
            >
                ⬅️ Back to Admin Dashboard
            </button>
            <h2 style={styles.header}>📦 Order Management Dashboard</h2>

            {orders.length === 0 ? (
                <p style={{ textAlign: 'center', padding: '50px', color: '#666', fontSize: '1.2rem' }}>
                    **No orders have been placed yet.** When a customer checks out, the orders will appear here.
                </p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Order ID</th>
                                <th style={styles.th}>Customer</th>
                                <th style={styles.th}>Date</th>
                                <th style={styles.th}>Total</th>
                                <th style={styles.th}>Products</th> 
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedOrders.map((order) => {
                                const currentStatus = getStatusForOrder(order);
                                const pendingUpdate = statusUpdates[order.id];

                                return (
                                    <tr key={order.id}>
                                        <td style={styles.td}>#{order.id}</td>
                                        <td style={styles.td}>{getUserName(order.userId)}</td>
                                        <td style={styles.td}>{new Date(order.date).toLocaleDateString('en-US', dateOptions)}</td>
                                        <td style={styles.td}>**${order.total.toFixed(2)}**</td>
                                        <td style={styles.td}>
                                            {order.items.map((item, index) => (
                                                <div key={index} style={{
                                                    ...styles.productItem,
                                                    // Remove bottom border for the last item in the list
                                                    borderBottom: index === order.items.length - 1 ? 'none' : styles.productItem.borderBottom
                                                }}>
                                                    <img 
                                                        // --- UPDATED SRC HERE ---
                                                        src={item.imagePath} 
                                                        // ------------------------
                                                        alt={item.name} 
                                                        style={styles.productImage} 
                                                        onError={(e) => e.target.style.display = 'none'}
                                                    />
                                                    <p style={styles.productName}>
                                                        {item.name} (x{item.quantity})
                                                    </p>
                                                </div>
                                            ))}
                                        </td>
                                        <td style={styles.td}>
                                            <span style={{ fontWeight: 'bold', color: pendingUpdate ? '#ffc107' : (currentStatus === 'Delivered' ? '#28a745' : (currentStatus === 'Shipped' ? '#007bff' : '#6c757d')) }}>
                                                {pendingUpdate || currentStatus}
                                            </span>
                                        </td>
                                        <td style={styles.td}>
                                            <select 
                                                value={pendingUpdate || currentStatus} 
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                style={styles.statusSelect}
                                            >
                                                {statuses.map(status => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </select>
                                            {pendingUpdate && (
                                                <button 
                                                    onClick={() => handleSaveStatus(order)}
                                                    style={styles.saveButton}
                                                >
                                                    Save
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
        </div>
    );
}

export default AdminOrderPage;