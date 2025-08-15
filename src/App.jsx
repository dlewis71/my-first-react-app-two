import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Body from './components/Body';
import Footer from './components/Footer';
import './App.css'; 

function App() {
  return (
    <div className="app-container">
      <Header name="My Header" />
      
    
      <div className="main-content">
        <Sidebar />
        <Body />
      </div>
      
      {/* The Footer component */}
      <Footer />
    </div>
  );
}

export default App;
