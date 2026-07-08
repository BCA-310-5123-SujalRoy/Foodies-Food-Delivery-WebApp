import React from 'react';
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <div className="p-5 mb-4 bg-light rounded-3 mt-1">
        <div className="container-fluid py-5">
            <h1 className='diplay-5 fw-bold'>Order Your favorite food here</h1>
            <p className='col-md-8 fs-4'>Discover the best food and drinks in Patna</p>
            <Link to="/explore" className='btn btn-primary btn'>Explore</Link>
        </div>
    </div>
  )
}

export default Header ;