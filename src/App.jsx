import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import AuditForm from "./components/AuditForm";
import ResultsTable from "./components/ResultsTable";
import SeoTable from "./components/SeoTable";
import PerformanceTable from "./components/PerformanceTable";
import TrackingTable from "./components/TrackingTable";
import OrmTable from "./components/OrmTable";
import Loader from "./components/Loader";
import { auditWebsite } from "./services/api";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [seoResults, setSeoResults] = useState([]);
  const [performance, setPerformance] = useState(null);
  const [tracking, setTracking] = useState(null);
  const [ormChecks, setOrmChecks] = useState([]);

  const handleAudit = async (url) => {
    if (!url) {
      setError("Please enter a valid website URL");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSeoResults([]);
    setPerformance(null);
    setTracking(null);
    setOrmChecks([]);

    try {
      const response = await auditWebsite(url);
      setResults(response.data.brokenLinks || []);
      setSeoResults(response.data.basicSeoChecks || []);
      setPerformance(response.data.performance || null);
      setTracking(response.data.tracking || null);
      setOrmChecks(response.data.ormChecks || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to audit website. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     DOWNLOAD PDF
  ======================= */
const downloadPDF = () => {
  const input = document.getElementById("audit-report");

  if (!input) {
    alert("Audit content not found");
    return;
  }

  import("html2canvas").then(({ default: html2canvas }) => {
    import("jspdf").then(({ jsPDF }) => {
      html2canvas(input, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("website-audit-report.pdf");
      });
    });
  });
};


  return (
    <div className="container">
      <h1>Website Audit Tool</h1>
      <p>
        Audit WordPress websites for broken links, SEO, performance, tracking &
        forms
      </p>

      <AuditForm onAudit={handleAudit} loading={loading} error={error} />
      {loading && <Loader />}

      {/* ================= AUDIT REPORT ================= */}
      <div id="audit-report">
        {!loading && results.length > 0 && (
          <ResultsTable results={results} />
        )}

        {!loading && seoResults.length > 0 && (
          <SeoTable data={seoResults} />
        )}

        {!loading && ormChecks.length > 0 && (
          <OrmTable data={ormChecks} />
        )}

        {!loading && performance && (
          <PerformanceTable data={performance} />
        )}

        {!loading && tracking && (
          <TrackingTable data={tracking} />
        )}
      </div>

      {!loading &&
        results.length === 0 &&
        seoResults.length === 0 &&
        ormChecks.length === 0 &&
        !performance &&
        !tracking &&
        !error && <p className="info">Run an audit to see results</p>}

      {/* 🔹 DOWNLOAD PDF BUTTON */}
      {!loading &&
        (results.length > 0 ||
          seoResults.length > 0 ||
          ormChecks.length > 0) && (
          <button className="download-btn" onClick={downloadPDF}>
  ⬇ Download Audit Report (PDF)
</button>

        )}
    </div>
  );
}

export default App;
