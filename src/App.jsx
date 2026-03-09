import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import HealthInsurance from './pages/HealthInsurance'
import TermInsurance from './pages/TermInsurance'
import CarInsurance from './pages/CarInsurance'
import BikeInsurance from './pages/BikeInsurance'
import ComparePlans from './pages/ComparePlans'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/health-insurance" element={<HealthInsurance />} />
        <Route path="/term-insurance" element={<TermInsurance />} />
        <Route path="/car-insurance" element={<CarInsurance />} />
        <Route path="/bike-insurance" element={<BikeInsurance />} />
        <Route path="/compare-plans" element={<ComparePlans />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}

export default App