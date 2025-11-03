import React, { useState } from 'react';
import Header from './components/Header';
import NewsInput from './components/NewsInput';
import ResultCard from './components/ResultCard';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  const [result, setResult] = useState(null);
  const [newsText, setNewsText] = useState('');

  const handleDetect = async (text) => {
    try {
      const response = await fetch('http://localhost:5001/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
      
      const data = await response.json();
      
      if (data.error) {
        alert(`Error: ${data.error}`);
        return;
      }
      
      setResult(data);
      setNewsText(text);
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while analyzing the news. Please try again.');
    }
  };

  const handleReset = () => {
    setResult(null);
    setNewsText('');
  };

  return (
    <div className="App">
      <Header />
      <div className="container">
        <div className="main-content">
          <div className="app-title">
            <h1>Fake News Detection System</h1>
            <p>Enter a news article to determine if it's real or fake using NLP techniques</p>
          </div>
          
          {!result ? (
            <NewsInput onDetect={handleDetect} />
          ) : (
            <ResultCard 
              result={result} 
              newsText={newsText} 
              onReset={handleReset} 
            />
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;