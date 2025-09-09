import { useEffect, useState } from "react";

function Statistics() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("urls")) || [];
    setUrls(stored);
  }, []);

  return (
    <div className="card">
      <h2>Shortened URL Statistics</h2>
      {urls.length === 0 ? (
        <p>No URLs shortened yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Original URL</th>
              <th>Short URL</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {urls.map((u, idx) => (
              <tr key={idx}>
                <td>{u.original}</td>
                <td className="short">{u.short}</td>
                <td>{u.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Statistics;
