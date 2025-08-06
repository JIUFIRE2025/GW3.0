import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ModulesInterface from './components/ModulesInterface';
import Services from './components/Services';
import Footer from './components/Footer';
import ProductIntroduction from './components/ProductIntroduction';
import SolutionsPage from './components/SolutionsPage';
import TradeKnowledge from './components/TradeKnowledge';
import CustomerCasesPage from './components/CustomerCasesPage';
import AboutPage from './components/AboutPage';
import FloatingNav from './components/FloatingNav';
import IntegratedAdminApp from './components/IntegratedAdminApp';
import FormButton from './components/FormButton';
import FeatureModulesContainer from './components/FeatureModulesContainer';
import HomepageCustomerCases from './components/HomepageCustomerCases';
import PartnerSupport from './components/PartnerSupport';
import CustomerServiceButton from './components/CustomerServiceButton';
import './index.css';

function MainApp() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' ? (
        <>
          <Hero />
          <ModulesInterface />
          <FeatureModulesContainer />
          <HomepageCustomerCases />
          <Services />
          <PartnerSupport />
          <Footer />
        </>
      ) : currentPage === 'product' ? (
        <>
          <ProductIntroduction />
          <Footer />
        </>
      ) : currentPage === 'solutions' ? (
        <>
          <SolutionsPage />
          <Footer />
        </>
      ) : currentPage === 'knowledge' ? (
        <>
          <TradeKnowledge />
          <Footer />
        </>
      ) : currentPage === 'cases' ? (
        <>
          <CustomerCasesPage />
          <Footer />
        </>
      ) : currentPage === 'about' ? (
        <>
          <AboutPage />
          <Footer />
        </>
      ) : null}
      
      {/* 客服咨询按钮 */}
      <CustomerServiceButton onClick={() => {}} />
    </div>
  );
}

function App() {
  const [apiStatus, setApiStatus] = useState<string>('检查中...');
  const [isProduction, setIsProduction] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<string>('home');

  useEffect(() => {
    // 检查是否为生产环境
    setIsProduction(import.meta.env.PROD);
    
    // 测试API连接
    const testAPI = async () => {
      try {
        const response = await fetch('/api/test');
        if (response.ok) {
          const data = await response.json();
          setApiStatus(`✅ API正常 - ${data.message}`);
        } else {
          setApiStatus(`❌ API错误 - HTTP ${response.status}`);
        }
      } catch (error) {
        setApiStatus(`❌ API连接失败 - ${error instanceof Error ? error.message : '未知错误'}`);
      }
    };

    testAPI();
  }, []);

  const handleCustomerServiceClick = () => {
    // 处理客服按钮点击
    console.log('客服按钮被点击');
  };

  return (
    <Router>
      <div className="App">
        {/* API状态显示 - 仅在开发环境或API有问题时显示 */}
        {(import.meta.env.DEV || apiStatus.includes('❌')) && (
          <div className="fixed top-0 left-0 right-0 bg-yellow-100 border-b border-yellow-400 text-yellow-800 px-4 py-2 text-sm z-50">
            <strong>API状态:</strong> {apiStatus} | 
            <strong>环境:</strong> {isProduction ? '生产' : '开发'} |
            <strong>时间:</strong> {new Date().toLocaleString()}
          </div>
        )}
        
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <FloatingNav />
        <CustomerServiceButton onClick={handleCustomerServiceClick} />
        
        <Routes>
          <Route path="/" element={<MainApp />} />
          <Route path="/admin" element={<IntegratedAdminApp />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;