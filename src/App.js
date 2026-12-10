import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { LanguageProvider } from './i18n/LanguageContext';
import Projects from './pages/projects/index.jsx';
import Careers from './pages/careers/index.jsx';
import ServicesPage from './pages/services/index.jsx';
import Support from './pages/support/Support.jsx';
import FAQ from './pages/faq/index.jsx';
import './styles/globals.css';
import './styles/motion.css';

const App = () => {
  return (
    <LanguageProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/servicios" element={<Layout><ServicesPage /></Layout>} />
        <Route path="/support" element={<Layout><Support /></Layout>} />
        <Route path="/proyectos" element={<Layout><Projects /></Layout>} />
        <Route path="/carreras" element={<Layout><Careers /></Layout>} />
        <Route path="faq" element={<Layout><FAQ /></Layout>} />
      </Routes>
    </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;