import React from 'react';
import {
  CContainer,
  CCard,
  CCardBody,
  CCardHeader,
  CRow,
  CCol,
  CHeader,
  CHeaderBrand
} from '@coreui/react';
import { Bar, Pie } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import quoteImage from '../assets/img.jfif';
import winterImg from '../assets/winter.jpg';
import springImg from '../assets/spring.jpg';
import summerImg from '../assets/summer.jpg';
import autumnImg from '../assets/autumn.webp';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement, 
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const barData = {
  labels: ['Winter', 'Spring', 'Summer', 'Autumn'],
  datasets: [
    {
      label: 'Energy Usage (kWh)',
      data: [120, 90, 150, 110],
      backgroundColor: 'white',
      hoverBackgroundColor: '#f0f0f0',
      borderRadius: 6,
      borderSkipped: false,
    },
  ],
};

const barOptions = {
  responsive: true,
  animation: {
    duration: 1500,
    easing: 'easeOutBounce',
  },
  plugins: {
    legend: {
      display: false,
      labels: { color: 'white' },
    },
    title: {
      display: true,
      text: 'Energy Usage History',
      color: 'white',
      font: { size: 18 },
    },
    tooltip: {
      titleColor: 'white',
      bodyColor: 'white',
    },
  },
  scales: {
    x: {
      ticks: { color: 'white' },
      grid: { color: 'rgba(255,255,255,0.1)' },
    },
    y: {
      ticks: { color: 'white' },
      grid: { color: 'rgba(255,255,255,0.1)' },
    },
  },
  hover: {
    mode: 'index',
    animationDuration: 400,
  },
};
const energyData = {
  labels: ['Air Conditioning', 'Computer', 'Dishwasher', 'Refrigerator', 'Heater',
  'Lights', 'Microwave', 'Oven', 'TV', 'Washing Machine'],
  datasets: [
    {
      data: [18,3,12,20,14,10,11,4,1,6],
      backgroundColor: [
        '#4BC0C0',
        '#FF6384',
        '#FFCE56',
        '#36A2EB',
        '#FF0000',
        '#FF00FF ',
        '#00FFFF',
        '#800080 ',
        '#00FF00 ',
        '#0000FF '

      ],
      borderColor: [
        '#FFFFFF',
      ],
      borderWidth: 1,
    },
  ],
};


const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: 'easeOut' },
  }),
};

const Header = () => (
  <CHeader
    position="fixed"
    className="mb-4"
    style={{
      backgroundColor: '#317256',
      color: 'white',
      textAlign: 'center',
      padding: '10px 0',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      zIndex: 1030,
      boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      justifyContent: 'center',
    }}
  >
    <CContainer>
      <CHeaderBrand className="mx-auto" style={{ color: 'white' }}>
        ENERGY CONSUMPTION FORECAST
      </CHeaderBrand>
    </CContainer>
  </CHeader>
);


const Dashboard = () => {
  return (
    <>
     <Header />

      {/* Dashboard Content */}
      <div
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '100vh',
          paddingTop: '30px', // space for header
        }}
      >
        <CContainer>
          <CRow className="mb-4">
            <CCol md={6}>
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                custom={0}
                whileHover={{ scale: 1.03, backgroundColor: 'white', color: '#000' }}
                transition={{ duration: 0.3 }}
                style={{ borderRadius: '12px' }}
              >
                <CCard
                  style={{ backgroundColor: '#317256', color: 'white', transition: 'all 0.3s ease-in-out' }}
                  className="shadow-lg"
                >
                  <CCardHeader><strong>User History</strong></CCardHeader>
                  <CCardBody>
                    <Bar data={barData} options={barOptions} />
                  </CCardBody>
                </CCard>
              </motion.div>
            </CCol>

            <CCol md={6}>
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                custom={0.3}
                whileHover={{ scale: 1.03, backgroundColor: 'white', color: '#000' }}
                transition={{ duration: 0.3 }}
                style={{ borderRadius: '12px' }}
              >
                <CCard
                  style={{ backgroundColor: '#317256', color: 'white', transition: 'all 0.3s ease-in-out' }}
                  className="shadow-lg text-center"
                >
                 <CCardHeader><strong>Energy Distribution</strong></CCardHeader>
<CCardBody>
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    flexWrap: 'wrap', // Allows wrapping on small screens
    gap: '40px',
     // Space between chart and legend
  }}>
    {/* Chart Container - smaller width to make space for legend */}
    <div style={{ width: '50%', minWidth: '250px' }}>
      <Pie 
        data={energyData}
        options={{
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: false // Hide default legend
            },
            tooltip: {
              callbacks: {
                label: (context) => `${context.label}: ${context.raw}%`
              }
            }
          }
        }}
      />
    </div>
    
    {/* Custom Side Legend */}
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      padding: '10px'
    }}>
      {energyData.labels.map((label, index) => (
        <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: energyData.datasets[0].backgroundColor[index],
            marginRight: '10px',
            borderRadius: '4px'
          }} />
          <span style={{ fontSize: '12px' }}>
            {label} ({energyData.datasets[0].data[index]}%)
          </span>
        </div>
      ))}
    </div>
  </div>
</CCardBody>

                  
                </CCard>
              </motion.div>
            </CCol>
          </CRow>

          <motion.div variants={fadeInUp} initial="hidden" animate="visible" custom={0.6}>
            <CRow>
              {[
                { img: winterImg, label: 'Winter', value: '14.8 kWh',value2:'20kWh', hoverColor: '#007bff' },
                { img: springImg, label: 'Spring', value: '12.4 kWh', value2:'12kWh',hoverColor: '#ff69b4' },
                { img: summerImg, label: 'Summer', value: '15.1 kWh',value2:'15kWh', hoverColor: '#ff8c00' },
                { img: autumnImg, label: 'Autumn', value: '12.2 kWh',value2:'12kWh', hoverColor: '#f1c40f' },
              ].map((season, idx) => (
                <CCol key={idx} md={3} className="mb-4">
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: season.hoverColor,
                    }}
                    transition={{ type: 'spring', stiffness: 250 }}
                    style={{
                      backgroundColor: '#317256',
                      color: 'white',
                      borderRadius: '8px',
                      padding: '8px',
                    }}
                  >
                    <CCard
                      style={{ backgroundColor: 'transparent', color: 'inherit', border: 'none' }}
                    >
                      <CCardHeader className="text-center border-0">
                        <strong>{season.label}</strong>
                      </CCardHeader>
                      <CCardBody>
                        <img
                          src={season.img}
                          alt={season.label}
                          style={{
                            width: '100%',
                            height: '120px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                          }}
                        />
                        <p className="mt-2 mb-0 text-center small ">
                          <strong>Actual Energy Usage:</strong> {season.value}
                          <br></br>
                          <strong>Required Energy Usage:</strong> {season.value2}
                        </p>
                      </CCardBody>
                    </CCard>
                  </motion.div>
                </CCol>
              ))}
            </CRow>
          </motion.div>
        </CContainer>
      </div>
    </>
  );
};

export default Dashboard;
