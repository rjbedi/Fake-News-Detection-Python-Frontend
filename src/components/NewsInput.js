import React, { useState } from 'react';

const NewsInput = ({ onDetect }) => {
  const [newsText, setNewsText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newsText.trim()) {
      setIsLoading(true);
      onDetect(newsText);
    }
  };

  return (
    <div className="input-section">
      <h2>Analyze News Article</h2>
      <form onSubmit={handleSubmit}>
        <div className="textarea-container">
          <label htmlFor="news-text">Paste the news article text here:</label>
          <textarea
            id="news-text"
            className="textarea"
            value={newsText}
            onChange={(e) => setNewsText(e.target.value)}
            placeholder="Enter the full text of the news article you want to verify..."
          />
        </div>
        <button 
          type="submit" 
          className="btn"
          disabled={isLoading || !newsText.trim()}
        >
          {isLoading ? (
            <>
              <span className="loading"></span>
              Analyzing...
            </>
          ) : (
            'Detect Fake News'
          )}
        </button>
      </form>
    </div>
  );
};

export default NewsInput;