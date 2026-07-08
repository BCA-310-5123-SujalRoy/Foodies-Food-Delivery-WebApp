import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';
import { assets } from '../../assets/assests';
import './MyIssues.css'; // Since we are styling similar to Orders, we might just use bootstrap classes, but we can have it

const MyIssues = () => {
    const { token } = useContext(StoreContext);
    const [data, setData] = useState([]);

    const fetchIssues = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/user/issues", {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.data) {
                setData(response.data);
            }
        } catch (error) {
            console.error("Error fetching user issues:", error);
        }
    }

    useEffect(() => {
        if (token) {
            fetchIssues();
        }
    }, [token]);

    return (
        <div className="container mt-5 mb-5">
            <h4 className="mb-4 text-primary">My Raised Issues</h4>
            <div className="row justify-content-center">
                <div className="col-12 card shadow-sm p-4">
                    {data.length === 0 ? (
                        <p className="text-muted text-center mt-3">You haven't raised any issues yet.</p>
                    ) : (
                        <div className="table-responsive">
                            <table className='table align-middle'>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Message</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        data.map((issue, index) => {
                                            return (
                                                <tr key={index}>
                                                    <td>{new Date(issue.createdAt).toLocaleDateString()}</td>
                                                    <td style={{ maxWidth: "400px", wordWrap: "break-word" }}>
                                                        {issue.message}
                                                    </td>
                                                    <td>
                                                        <span className={`badge ${issue.status === 'Resolved' ? 'bg-success' : issue.status === 'In Progress' ? 'bg-warning text-dark' : 'bg-primary'}`}>
                                                            {issue.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyIssues;
