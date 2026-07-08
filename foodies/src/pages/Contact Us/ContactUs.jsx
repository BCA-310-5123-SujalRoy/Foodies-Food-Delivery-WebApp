import React, { useState } from 'react';
import './ContactUs.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/contact/raise", formData);
      if (response.status === 201) {
        toast.success("Issue raised successfully!");
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          message: ''
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to raise issue. Please try again.");
    }
  };

  return (
    <section className="py-5">
    <div className="container">
        <div className="row justify-content-center">
            <div className="col-lg-8">
                <div className="contact-form p-5 shadow-sm bg-white">
                    <h2 className="text-center mb-4">Get in Touch</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <input type="text" className="form-control custom-input" placeholder="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <input type="text" className="form-control custom-input" placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
                            </div>
                            <div className="col-12">
                                <input type="email" className="form-control custom-input" placeholder="Email Address" name="email" value={formData.email} onChange={handleChange} required />
                            </div>
                            <div className="col-12">
                                <textarea className="form-control custom-input" rows="5" placeholder="Your Message" name="message" value={formData.message} onChange={handleChange} required></textarea>
                            </div>
                            <div className="col-12">
                                <button className="btn btn-primary w-100 py-3" type="submit">Send Message</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>
  )
}

export default ContactUs;