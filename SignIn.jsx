import React, { useState } from 'react';
import {
  CContainer,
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
import { motion } from 'framer-motion';
import bgImage from '../assets/bg.avif';



const SignIn = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/auth/signin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('token', data.token);
      setVisible(true); // Show success modal
    } else {
      alert(data.message || 'Login failed');
    }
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

  const handleClose = () => {
    setVisible(false);
    navigate('/mainpage'); // redirect after closing popup
  };

  return (
    <div style={backgroundStyle}>
      <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px #77ab59' }}
            >
            
      <CCard style={cardStyle}>
       
         
        <CCardBody>
          <h2 className="text-center mb-4 ">Sign In</h2>
          <CForm onSubmit={handleSubmit}>
            <div className="mb-3">
              <CFormLabel htmlFor="username">Username</CFormLabel>
              <CFormInput
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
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
              />
            </div>
            <CButton color="success
            " className="w-100" type="submit">
              <i className="bi bi-lock-fill me-2 "></i> Sign In
            </CButton>
            <div className="text-center mt-3">
  <CButton
    color="link"
    className="px-0 text-success"
    onClick={() => navigate('/signup')}
  >
    Don’t have an account? <strong>Create Account</strong>
  </CButton>
</div>

          </CForm>
        </CCardBody>
        
        
      </CCard>
      </motion.div>
      
      
          

      {/* ✅ Success Popup Modal */}
      <CModal visible={visible} onClose={handleClose} alignment="center">
        <CModalHeader>Login Successful</CModalHeader>
        <CModalBody>You have been signed in successfully!</CModalBody>
        <CModalFooter>
          <CButton color="success" onClick={handleClose}>
            Go to Dashboard
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
    
  );
};

export default SignIn;
