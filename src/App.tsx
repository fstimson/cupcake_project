import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Introduction from './pages/Introduction';
import PowerBI from './pages/PowerBI';
import GoogleEarth from './pages/GoogleEarth';
import Julius from './pages/Julius';
import Plans from './pages/Plans';
import Contact from './pages/Contact';
import About from './pages/About';
import TermsPrivacy from './pages/TermsPrivacy';
import Admin from './pages/Admin';
import WebsiteInfo from './pages/WebsiteInfo';
import BlueNile from './pages/BlueNile';
import Whiteboards from './pages/Whiteboards';
import Data from './pages/Data';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/introduction" element={<Introduction />} />
            <Route path="/powerbi" element={<PowerBI />} />
            <Route path="/google-earth" element={<GoogleEarth />} />
            <Route path="/julius" element={<Julius />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Navigate to="/about" replace />} />
            <Route path="/terms-privacy" element={<TermsPrivacy />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/website-info" element={<WebsiteInfo />} />
            <Route path="/blue-nile" element={<BlueNile />} />
            <Route path="/whiteboards" element={<Whiteboards />} />
            <Route path="/data" element={<Data />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;