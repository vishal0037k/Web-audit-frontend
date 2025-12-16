import { useState } from "react";
import "./AuditForm.css";

const AuditForm = ({ onAudit, loading, error }) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAudit(url);
  };

  return (
    <form className="input-group" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Auditing..." : "Audit"}
      </button>

      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default AuditForm;
