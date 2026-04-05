import './App.css';
import React, { useState } from 'react';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';

function App() {

  // 🌙 Dark Mode State
  const [mode, setMode] = useState('light');

  // 🔁 Toggle Function
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = 'white';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  };

  return (
    <>
      {/* 🔥 Navbar */}
      <Navbar 
        title="TextUtils Pro"
        aboutText="About App"
        mode={mode}
        toggleMode={toggleMode}
      />

      {/* 📄 Main Content */}
      <div className="container my-4">
        <TextForm 
          heading="Enter the text to analyze below"
          mode={mode}
        />
      </div>
    </>
  );
}

export default App;