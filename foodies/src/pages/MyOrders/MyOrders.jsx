import React, { useContext, useEffect, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assests';
import "./MyOrders.css";

const MyOrders = () => {
    const { token } = useContext(StoreContext);
    const [data, setData] = useState([]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/orders', { headers: { "Authorization": `Bearer ${token}` } });
            // Reverse to show newest orders first
            setData([...response.data].reverse());
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    }

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    const getStatusClass = (status) => {
        switch (status) {
            case 'Food Preparing': return 'status-preparing';
            case 'Out For Delivery': return 'status-delivery';
            case 'Delivered': return 'status-delivered';
            default: return 'status-preparing';
        }
    };

    return (
        <div className="container my-orders-container">
            <h2 className="fw-bold mb-4">My Orders</h2>
            
            <div className="orders-grid">
                {data.map((order, index) => {
                    return (
                        <div className="user-order-card" key={index}>
                            <div className="user-order-header">
                                <h5>
                                    <img src={assets.delivery} alt="" height={28} width={28} className="me-2" />
                                    Order #{order.id ? order.id.slice(-6).toUpperCase() : 'N/A'}
                                </h5>
                            </div>
                            
                            <div className="user-order-body">
                                <div className="order-items-list">
                                    {order.orderedItems?.map((item, idx) => (
                                        <div className="user-order-item" key={idx}>
                                            <div>
                                                <span className="user-order-item-qty">{item.quantity}x</span>
                                                {item.name}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="user-order-address">
                                    <i className="bi bi-geo-alt-fill"></i>
                                    <div>{order.userAddress || 'No address provided'}</div>
                                </div>

                                <div className="user-order-total">
                                    <span className="user-order-total-label">Total Amount</span>
                                    <span className="user-order-total-amount">&#x20B9;{order.amount?.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="user-order-footer">
                                <div className={`status-text ${getStatusClass(order.orderStatus)}`}>
                                    <span className="status-dot"></span>
                                    {order.orderStatus || 'Pending'}
                                </div>
                                
                                <button className="track-btn" onClick={fetchOrders}>
                                    Track Order
                                </button>
                            </div>
                        </div>
                    )
                })}
                
                {data.length === 0 && (
                    <div className="col-12 text-center py-5 text-muted">
                        <h4>You haven't placed any orders yet.</h4>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;