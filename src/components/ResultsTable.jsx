import "./ResultsTable.css";
const ResultsTable = ({ results }) => {
  if (!results.length) return null;

  return (
    <>
     <h2>📊 Basic Broken Link & anchor Checks</h2>
    <table>
      <thead>
        <tr>
          <th>Page URL</th>
          <th>Broken Link</th>
          <th>Anchor Text</th>
          <th>Status</th>
          <th>Comment</th>
        </tr>
      </thead>
      <tbody>
        {results.map((item, index) => (
          <tr key={index}>
            <td>{item.pageUrl}</td>
            <td>{item.faultyLink}</td>
            <td>{item.anchorText}</td>
            <td>{item.statusCode}</td>
            <td>{item.comment}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
    
  );
};

export default ResultsTable;
