import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';

import { toast } from 'react-toastify';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/orders/all");
      const fetchedOrders = response.data;
      
      // Sort orders by id or date to show newest first, assuming id is sequential or objectId
      const sortedOrders = [...fetchedOrders].reverse();
      setOrders(sortedOrders);

      // Calculate total revenue from all orders
      const revenue = fetchedOrders.reduce((sum, order) => {
        return sum + (order.amount || 0);
      }, 0);
      
      setTotalRevenue(revenue);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const generateIncomeReport = () => {
    if (orders.length === 0) {
      toast.info("No data available to generate report.");
      return;
    }

    // CSV Headers
    const headers = ["Order ID", "Amount (INR)", "Status", "Items Count", "Customer Address", "Customer Phone"];
    
    // CSV Rows
    const rows = orders.map(order => [
      order.id || "N/A",
      (order.amount || 0).toFixed(2),
      order.orderStatus || "N/A",
      order.orderedItems?.length || 0,
      `"${(order.userAddress || "").replace(/"/g, '""')}"`,
      order.phoneNumber || "N/A"
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    // Create a blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Income_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Income report downloaded successfully!");
  };

  return (
    <div className="container py-4 dashboard-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Dashboard Overview</h2>
        <button className="btn btn-primary" onClick={generateIncomeReport}>
          <i className="bi bi-download me-2"></i> Download Income Report
        </button>
      </div>
      
      <div className="row mb-4">
        {/* Revenue Card */}
        <div className="col-md-6 mb-3">
          <div className="card text-white bg-success h-100 dashboard-card">
            <div className="card-body d-flex flex-column align-items-center justify-content-center py-5">
              <h5 className="card-title text-uppercase fw-bold mb-3">Total Revenue</h5>
              <h2 className="display-4 fw-bolder m-0">&#x20B9;{totalRevenue.toFixed(2)}</h2>
            </div>
          </div>
        </div>

        {/* Orders Count Card */}
        <div className="col-md-6 mb-3">
          <div className="card text-white bg-primary h-100 dashboard-card">
            <div className="card-body d-flex flex-column align-items-center justify-content-center py-5">
              <h5 className="card-title text-uppercase fw-bold mb-3">Total Orders</h5>
              <h2 className="display-4 fw-bolder m-0">{orders.length}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card transaction-card">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0 fw-bold">Recent Transactions</h5>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="px-4 py-3">Order ID</th>
                      <th className="py-3">Items</th>
                      <th className="py-3">Amount</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 10).map((order, index) => (
                      <tr key={index}>
                        <td className="px-4 fw-bold text-secondary">
                          {order.id ? order.id.slice(-6).toUpperCase() : `ORD-${index}`}
                        </td>
                        <td>{order.orderedItems?.length || 0} items</td>
                        <td className="fw-bold">&#x20B9;{order.amount.toFixed(2)}</td>
                        <td>
                          <span className={`badge rounded-pill ${order.orderStatus === 'Delivered' ? 'bg-success' : 'bg-warning text-dark'}`}>
                            {order.orderStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center py-4 text-muted">No transactions found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
