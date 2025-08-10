import React, { useState, useRef } from 'react';
import {
  CContainer,
  CCard,
  CCardBody,
  CCardHeader,
  CRow,
  CCol,
  CFormInput,
  CFormSelect,
  CFormLabel,
  CButton,
  CSpinner,
  CAlert,
} from '@coreui/react';
import { motion } from 'framer-motion';
import Dashboard from './Dashboard';
import { getPredictedEnergy } from '../api/predict.jsx'; // Make sure path is correct

const applianceTypes = [
  'Air Conditioning', 'Computer', 'Dishwasher', 'Fridge', 'Heater',
  'Lights', 'Microwave', 'Oven', 'TV', 'Washing Machine',
];

const seasons = ['Winter', 'Spring', 'Summer', 'Fall'];

const ApplianceInputPage = () => {
  const [applianceCount, setApplianceCount] = useState(1);
  const [totalEnergy, setTotalEnergy] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef(null);
  const resultRef = useRef(null);

  const handleCountChange = (e) => {
    const val = parseInt(e.target.value);
    if (val >= 1 && val <= 10) setApplianceCount(val);
  };

  const scrollToResult = () => {
    resultRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const validateForm = () => {
    const season = document.getElementById('season')?.value;
    const householdSize = document.getElementById('householdSize')?.value;
    const outdoorTemp = document.getElementById('outdoorTemp')?.value;
    const costPerUnit = document.getElementById('costPerUnit')?.value;

    if (!season || !householdSize || !outdoorTemp || !costPerUnit) {
      setError('Please fill out all required fields.');
      return false;
    }

    for (let i = 0; i < applianceCount; i++) {
      const appliance = document.getElementById(`appliance-${i}`)?.value;
      if (!appliance) {
        setError(`Please select Appliance Type ${i + 1}`);
        return false;
      }
    }

    setError('');
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setShowResult(false);

    const season = document.getElementById('season').value;
    const householdSize = parseInt(document.getElementById('householdSize').value);
    const outdoorTemp = parseFloat(document.getElementById('outdoorTemp').value);
    const costPerUnit = parseFloat(document.getElementById('costPerUnit').value);
    const appliances = [];

    for (let i = 0; i < applianceCount; i++) {
      const applianceType = document.getElementById(`appliance-${i}`).value;
      appliances.push(applianceType);
    }

    const formValues = {
      season,
      householdSize,
      outdoorTemp,
      appliances,
    };

    try {
      const energy = await getPredictedEnergy(formValues);
      const cost = energy * costPerUnit;

      setTotalEnergy(energy.toFixed(2));
      setTotalCost(cost.toFixed(2));
      setShowResult(true);
      scrollToResult();
    } catch (err) {
      console.error(err);
      setError('Failed to fetch prediction. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div style={{ backgroundColor: '#234d20', minHeight: '100vh', padding: '40px 0', color: 'white' }}>
      <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 100 }}>
        <CContainer>
          <Dashboard />
        </CContainer>
      </motion.div>

      <div ref={formRef} className="mt-5">
        <CContainer>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01, boxShadow: '0 0 25px #77ab59' }}
          >
            <CCard style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', color: 'white', padding: '40px' }}>
              <CCardHeader className="text-center" style={{ fontSize: '1.5rem' }}>
                <strong>📋 Appliance Input Form</strong>
              </CCardHeader>
              <CCardBody>
                {error && <CAlert color="danger">{error}</CAlert>}

                <CRow className="mb-4">
                  <CCol md={4}>
                    <CFormLabel htmlFor="applianceCount">Number of Appliances (1–10)</CFormLabel>
                    <CFormInput type="number" id="applianceCount" value={applianceCount} min={1} max={10} onChange={handleCountChange} />
                  </CCol>
                  <CCol md={4}>
                    <CFormLabel htmlFor="season">Season</CFormLabel>
                    <CFormSelect id="season">
                      <option value="">Select Season</option>
                      {seasons.map((season, idx) => (
                        <option key={idx} value={season}>{season}</option>
                      ))}
                    </CFormSelect>
                  </CCol>
                  <CCol md={4}>
                    <CFormLabel htmlFor="householdSize">Household Size</CFormLabel>
                    <CFormInput type="number" id="householdSize" min={1} />
                  </CCol>
                </CRow>

                <CRow className="mb-4">
                  <CCol md={6}>
                    <CFormLabel htmlFor="outdoorTemp">Outdoor Temperature (°C)</CFormLabel>
                    <CFormInput type="number" id="outdoorTemp" step="0.1" />
                  </CCol>
                  <CCol md={6}>
                    <CFormLabel htmlFor="costPerUnit">Cost per Unit Energy (₹/kWh)</CFormLabel>
                    <CFormInput type="number" id="costPerUnit" step="0.01" />
                  </CCol>
                </CRow>

                {[...Array(applianceCount)].map((_, i) => (
                  <CRow key={i} className="mb-3">
                    <CCol md={6}>
                      <CFormLabel>Appliance Type {i + 1}</CFormLabel>
                      <CFormSelect id={`appliance-${i}`}>
                        <option value="">Select Appliance</option>
                        {applianceTypes.map((type, idx) => (
                          <option key={idx} value={type}>{type}</option>
                        ))}
                      </CFormSelect>
                    </CCol>
                  </CRow>
                ))}

                <div className="text-center mt-4">
                  <CButton color="success" onClick={handleSubmit} size="lg" disabled={loading}>
                    {loading ? <CSpinner size="sm" color="light" /> : 'Submit'}
                  </CButton>
                </div>
              </CCardBody>
            </CCard>
          </motion.div>
        </CContainer>
      </div>

      {showResult && (
        <div ref={resultRef} className="mt-5">
          <CContainer>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px #77ab59' }}
            >
              <CCard style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', color: 'white', padding: '40px' }} className="text-center">
                <CCardHeader style={{ fontSize: '1.5rem' }}>
                  <strong>🔍 Energy Consumption Result</strong>
                </CCardHeader>
                <CCardBody>
                  <motion.h2
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ color: '#c9df8a', marginBottom: '20px' }}
                  >
                    Total Energy Consumption: <strong>{totalEnergy} kWh</strong>
                  </motion.h2>
                  <motion.h2
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{ color: '#c9df8a' }}
                  >
                    Total Cost: <strong>₹{totalCost}</strong>
                  </motion.h2>
                </CCardBody>
              </CCard>
            </motion.div>
          </CContainer>
        </div>
      )}
    </div>
  );
};

export default ApplianceInputPage;
