import React from 'react';
import { Link } from 'react-router-dom';
import { assests } from '../../assets/assests';

const Sidebar = ({sidebarVisible}) => {
  return (
    <div className={`border-end bg-white ${sidebarVisible ? '':'d-none'}`} id="sidebar-wrapper">
        <div className="sidebar-heading border-bottom bg-light">
            <img src={assests.logo} alt="" height={40} width={40}/>
        </div>
        <div className="list-group list-group-flush">

            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/dashboard">
            <i className='bi bi-speedometer2 me-2'></i> Dashboard</Link>

            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/add">
            <i className='bi bi-plus-circle me-2'></i> Add Food</Link>
            
            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/list">
            <i className='bi bi-list-ul me-2'></i> List Food</Link>
            
            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/order">
            <i className='bi bi-cart me-2'></i> Orders</Link>
            
            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/issues">
            <i className='bi bi-exclamation-circle me-2'></i> Issues Raised</Link>

        </div>
    </div>
  )
}

export default Sidebar;