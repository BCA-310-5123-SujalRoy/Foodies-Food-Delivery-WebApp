import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Issues = () => {
  const [data,setData] = useState([]);
  
  const fetchIssues= async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/admin/issues");
      if (response.data) {
        setData(response.data);
      }
    } catch (error) {
      console.error("Error fetching issues:", error);
    }
  };

  const updateStatus = async (event, issueId) =>{
    try {
      const response = await axios.patch(`http://localhost:8080/api/admin/issues/${issueId}?status=${event.target.value}`);
      if (response.status === 200) {
        await fetchIssues();
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  }

  useEffect(()=>{
    fetchIssues();
  },[]);

  return (
    <div className="container">
        <div className="py-5 row justify-content-center">
            <div className="col-11 card">
                <h4 className="m-3 text-primary">Issues Raised</h4>
                <table className='table table-responsive'>
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Contact</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((issue,index) => {
                                return (
                                    <tr key={index}>
                                        <td>
                                          {issue.firstName} {issue.lastName}
                                        </td>
                                        <td>
                                          {issue.email}
                                        </td>
                                        <td style={{maxWidth: "300px", wordWrap: "break-word"}}>
                                          {issue.message}
                                        </td>
                                        <td>{new Date(issue.createdAt).toLocaleString()}</td>
                                        <td>
                                            <select className="form-control" onChange={(event)=> updateStatus(event,issue.id)} value={issue.status}>
                                              <option value="Open">Open</option>
                                              <option value="In Progress">In Progress</option>
                                              <option value="Resolved">Resolved</option>
                                            </select>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

export default Issues;
