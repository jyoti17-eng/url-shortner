import { useState } from "react";

function Shortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = () => {
    if (!url) return;
    const fakeShort = "short.ly/" + Date.now().toString().slice(-5);
    setShortUrl(fakeShort);

    const existing = JSON.parse(localStorage.getItem("urls")) || [];
    const newEntry = { original: url, short: fakeShort, createdAt: new Date().toLocaleString() };
    localStorage.setItem("urls", JSON.stringify([newEntry, ...existing]));
    setUrl("");
  };

  return (
    <div className="card">
      <h2>Enter URL to Shorten</h2>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter full URL..."
      />
      <button onClick={handleShorten}>Shorten</button>

      {shortUrl && (
        <div className="result">
          <p><b>Shortened URL:</b></p>
          <a href={`https://${shortUrl}`} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default Shortener;
