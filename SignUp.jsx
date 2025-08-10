
import React, { useState } from 'react';
import {
  CForm,
  CFormInput,
  CButton,
  CCard,
  CCardBody,
  CFormLabel,
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
} from '@coreui/react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/bg.avif';
import { motion } from 'framer-motion';


const SignUp = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include'
      });

      const data = await res.json();

      if (res.ok) {
        setFormData({ username: '', email: '', password: '' });
        setShowModal(true); // Show popup
      } else {
        alert(data.message || 'SignUp failed');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
      console.error(error);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate('/signin');
  };

  const backgroundStyle = {
     backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const cardStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    color: 'white',
    borderRadius: '1rem',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    padding: '2rem',
    minWidth: '500px',
  };

  return (
    <>
      <div style={backgroundStyle}>
        <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px #77ab59'  }}
            >
        <CCard style={cardStyle}>
          <CCardBody>
            <h2 className="text-center mb-4">Sign Up</h2>
            <CForm onSubmit={handleSubmit}>
              <div className="mb-3">
                <CFormLabel htmlFor="username">Username</CFormLabel>
                <CFormInput
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="email">Email</CFormLabel>
                <CFormInput
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="mb-4">
                <CFormLabel htmlFor="password">Password</CFormLabel>
                <CFormInput
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <CButton color="success" className="w-100" type="submit">
                <i className="bi bi-lock-fill me-2"></i> Create Account
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
        </motion.div>
      </div>

      {/* Modal for Success Message */}
      <CModal visible={showModal} onClose={handleModalClose} alignment="center">
        <CModalHeader>User Created</CModalHeader>
        <CModalBody>
          USER CREATED SUCCESSFULLY
        </CModalBody>
        <CModalFooter>
          <CButton color="success" onClick={handleModalClose}>
            OK
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  );
};

export default SignUp;

