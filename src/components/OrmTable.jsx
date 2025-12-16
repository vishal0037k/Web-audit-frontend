import "./OrmTable.css";

const OrmTable = ({ data }) => {
  if (!data) return null;

  return (
    <div className="orm-table-container">
      <h2>📝 ORM Checks (Forms)</h2>

      {data.length === 0 ? (
        <p className="orm-info">
          No HTML forms detected.  
          JS-based forms (Elementor, Contact Form 7, WPForms, popups) cannot be
          crawled.
        </p>
      ) : (
        <table className="orm-table">
          <thead>
            <tr>
              <th>Page URL</th>
              <th>Form #</th>
              <th>Fields</th>
              <th>Action URL</th>
              <th>Submit Clickable</th>
              <th>Issue</th>
            </tr>
          </thead>

          <tbody>
            {data.map((form, i) => (
              <tr key={i}>
                <td className="url">{form.pageUrl}</td>
                <td>{form.formIndex}</td>
                <td>{form.fieldsCount}</td>
                <td className="url">{form.actionUrl}</td>
                <td
                  className={
                    form.submitClickable ? "status-ok" : "status-error"
                  }
                >
                  {form.submitClickable ? "Yes" : "No"}
                </td>
                <td
                  className={
                    form.issue === "No issue detected"
                      ? "status-ok"
                      : "status-warn"
                  }
                >
                  {form.issue}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrmTable;
