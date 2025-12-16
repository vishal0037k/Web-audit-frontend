import "./TrackingTable.css";

const TrackingTable = ({ data }) => {
  if (!data) return null;

  return (
    <div className="table-wrapper">
      <h2>Tracking Checks</h2>

      <table>
        <thead>
          <tr>
            <th>Check</th>
            <th>Status</th>
            <th>Source</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Google Analytics 4</td>
            <td>{data.ga4Present ? "Yes" : "No"}</td>
            <td>{data.ga4Source}</td>
          </tr>

          <tr>
            <td>Google Tag Manager</td>
            <td>{data.gtmPresent}</td>
            <td>-</td>
          </tr>

          <tr>
            <td>Meta Pixel</td>
            <td>{data.metaPixelPresent ? "Yes" : "No"}</td>
            <td>{data.metaPixelSource}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TrackingTable;
