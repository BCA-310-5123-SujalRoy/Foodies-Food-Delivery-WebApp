import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './Orders.css';

const Orders = () => {
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/orders/all");
      if (response.data) {
        // Reverse to show newest first
        setData([...response.data].reverse());
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to fetch orders.");
    }
  };

  const updateStatus = async (event, orderId) => {
    try {
      const response = await axios.patch(`http://localhost:8080/api/orders/status/${orderId}?status=${event.target.value}`);
      if (response.status === 200) {
        toast.success("Order status updated!");
        await fetchOrders();
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status.");
    }
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Food Preparing': return 'bg-warning text-dark';
      case 'Out For Delivery': return 'bg-info text-dark';
      case 'Delivered': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className="orders-container">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h2 className="fw-bold m-0">Order Management</h2>
        <span className="badge bg-primary fs-6">{data.length} Total Orders</span>
      </div>
      
      <div className="orders-grid">
        {data.map((order, index) => {
          return (
            <div className="order-card" key={index}>
              <div className="order-header">
                <h5>Order #{order.id ? order.id.slice(-6).toUpperCase() : 'N/A'}</h5>
                <span className={`badge ${getStatusColor(order.orderStatus)}`}>
                  {order.orderStatus || 'Pending'}
                </span>
              </div>
              
              <div className="order-body">
                <div className="order-section-title">Customer Info</div>
                <div className="order-customer-info">
                  <p><i className="bi bi-person-circle"></i> {order.email || 'Guest User'}</p>
                  <p><i className="bi bi-telephone-fill"></i> {order.phoneNumber || 'No phone provided'}</p>
                </div>

                <div className="order-section-title">Delivery Address</div>
                <div className="order-address">
                  <p><i className="bi bi-geo-alt-fill text-danger"></i> {order.userAddress || 'No address provided'}</p>
                </div>

                <div className="order-section-title">Items ({order.orderedItems?.length || 0})</div>
                <div className="order-items-list">
                  {order.orderedItems?.map((item, idx) => (
                    <div className="order-item" key={idx}>
                      <div>
                        <span className="order-item-qty">{item.quantity}x</span>
                        {item.name}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-total">
                  <span className="order-total-label">Total Amount</span>
                  <span className="order-total-amount">&#x20B9;{order.amount?.toFixed(2)}</span>
                </div>
              </div>

              <div className="order-footer">
                <select 
                  className="status-select" 
                  onChange={(event) => updateStatus(event, order.id)} 
                  value={order.orderStatus}
                >
                  <option value="Food Preparing">Food Preparing</option>
                  <option value="Out For Delivery">Out For Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          );
        })}
        {data.length === 0 && (
          <div className="col-12 text-center py-5 text-muted">
            <h4>No orders found.</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;