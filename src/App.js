import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputXml, setInputXml] = useState('');
  const [outputXml, setOutputXml] = useState('');

  const transformXml = () => {
    try {
      // Parse the input XML and apply transformation rules
      let transformed = inputXml;

      // Rule 1: Extract cpn content and remove cpn-id structure
      transformed = transformed.replace(
        /<cpn-id><partno>.*?<\/partno><cpn>(.*?)<\/cpn><\/cpn-id>/g,
        '$1'
      );

      // Rule 2: Convert "as" to "assembly" (case insensitive)
      transformed = transformed.replace(/\bas\b/gi, 'assembly');

      // Rule 3: Convert "gp" to "group" (case insensitive)
      transformed = transformed.replace(/\bgp\b/gi, 'group');

      // Rule 4: Make second word lowercase
      transformed = transformed.replace(
        /(<para>)(\w+)(\s+)(\w+)/g,
        (match, p1, firstWord, space, secondWord) => {
          return p1 + firstWord + space + secondWord.toLowerCase();
        }
      );

      // Clean up any extra whitespace
      transformed = transformed.replace(/\s+/g, ' ').trim();

      setOutputXml(transformed);
    } catch (error) {
      setOutputXml('Error: Invalid XML format');
    }
  };

  const clearAll = () => {
    setInputXml('');
    setOutputXml('');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputXml).then(() => {
      alert('Output copied to clipboard!');
    });
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>XML Transformer by Santhiya</h1>
          <p>Transform XML with custom rules</p>
        </header>

        <div className="content">
          <div className="input-section">
            <h2>Input XML</h2>
            <textarea
              className="xml-input"
              value={inputXml}
              onChange={(e) => setInputXml(e.target.value)}
              placeholder="Paste your XML here..."
              rows={15}
            />
          </div>

          <div className="output-section">
            <div className="output-header">
              <h2>Output XML</h2>
              {outputXml && (
                <button className="btn btn-copy" onClick={copyToClipboard}>
                  Copy to Clipboard
                </button>
              )}
            </div>
            <textarea
              className="xml-output"
              value={outputXml}
              readOnly
              placeholder="Transformed XML will appear here..."
              rows={15}
            />
          </div>
        </div>

        <div className="controls">
          <button className="btn btn-primary" onClick={transformXml}>
            Transform XML
          </button>
          <button className="btn btn-secondary" onClick={clearAll}>
            Clear All
          </button>
        </div>

        <div className="rules-info">
          <h3>Transformation Rules:</h3>
          <ul>
            <li>Extract component name from cpn-id structure</li>
            <li>Convert "as" to "assembly"</li>
            <li>Convert "gp" to "group"</li>
            <li>Make second word lowercase</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
