import "./PerformanceTable.css";

const PerformanceTable = ({ data }) => {
  if (!data) return null;

  // 🟥 Handle PageSpeed error
  if (data.error) {
    return (
     <div className="perf-table-container">
  <h2>⚡ Performance Checks (PageSpeed)</h2>

  <p className="error">
    {/* PageSpeed API quota exceeded. Try again later or use a new API key. */}
  </p>

  <a
    href="https://pagespeed.web.dev/"
    target="_blank"
    rel="noopener noreferrer"
    className="ps-link-btn"
  >
    Check PageSpeed Manually
  </a>
</div>

    );
  }

  const desktopScore = Number(data.desktopScore);
  const mobileScore = Number(data.mobileScore);
  const lcp = Number(data.lcp);
  const cls = Number(data.cls);
  const tbt = Number(data.tbt);

  const renderValue = (value, suffix = "") =>
    isNaN(value) ? "N/A" : `${value}${suffix}`;

  return (
    <div className="perf-table-container">
      <h2>⚡ Performance Checks (PageSpeed)</h2>

      <table className="perf-table">
        <thead>
          <tr>
            <th>Metric</th>
            <th>Value</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Desktop Score</td>
            <td>{renderValue(desktopScore)}</td>
            <td className={desktopScore >= 90 ? "ok" : "warn"}>
              {desktopScore >= 90 ? "Good" : "Needs Improvement"}
            </td>
          </tr>

          <tr>
            <td>Mobile Score</td>
            <td>{renderValue(mobileScore)}</td>
            <td className={mobileScore >= 90 ? "ok" : "warn"}>
              {mobileScore >= 90 ? "Good" : "Needs Improvement"}
            </td>
          </tr>

          <tr>
            <td>LCP (s)</td>
            <td>{renderValue(lcp, "s")}</td>
            <td className={lcp <= 2.5 ? "ok" : "error"}>
              {lcp <= 2.5 ? "Good" : "Poor"}
            </td>
          </tr>

          <tr>
            <td>CLS</td>
            <td>{renderValue(cls)}</td>
            <td className={cls <= 0.1 ? "ok" : "error"}>
              {cls <= 0.1 ? "Good" : "Poor"}
            </td>
          </tr>

          <tr>
            <td>TBT (ms)</td>
            <td>{renderValue(tbt, " ms")}</td>
            <td className={tbt <= 200 ? "ok" : "warn"}>
              {tbt <= 200 ? "Good" : "Needs Improvement"}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PerformanceTable;
