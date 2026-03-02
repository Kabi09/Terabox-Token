import { useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function App() {
  const [jsonInput, setJsonInput] = useState('{\n  "token": "",\n  "name": ""\n}');
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    setError("");
    setResponse(null);
    setLoading(true);
    try {
      const body = JSON.parse(jsonInput);
      const res = await fetch(`${API_URL}/api/data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGet = async () => {
    setError("");
    setResponse(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/data`);
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">
          <span className="icon">⚡</span> Terbox Token
        </h1>
        <p className="subtitle">Post data to replace the old, or fetch the latest.</p>

        <div className="card">
          <label className="label">JSON Payload</label>
          <textarea
            className="textarea"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            rows={8}
            spellCheck={false}
          />

          <div className="btn-group">
            <button className="btn btn-primary" onClick={handlePost} disabled={loading}>
              {loading ? "Sending…" : "POST Data"}
            </button>
            <button className="btn btn-secondary" onClick={handleGet} disabled={loading}>
              {loading ? "Fetching…" : "GET Data"}
            </button>
          </div>
        </div>

        {error && (
          <div className="card card-error">
            <p className="error-title">⛔ Error</p>
            <p>{error}</p>
          </div>
        )}

        {response && (
          <div className={`card ${response.success ? "card-success" : "card-error"}`}>
            <p className="response-title">{response.success ? "✅ Success" : "⛔ Failed"}</p>
            <pre className="response-body">{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
