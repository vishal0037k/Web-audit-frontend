import "./SeoTable.css";
const SeoTable = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="seo-table-container">
      <h2>📊 Basic SEO Checks</h2>

      <table className="seo-table">
        <thead>
          <tr>
            <th>Page URL</th>
            <th>Title</th>
            <th>Meta Description</th>
            <th>H1 Count</th>
            <th>Missing Alt</th>
            <th>Canonical</th>
            <th>Sitemap</th>
          </tr>
        </thead>

        <tbody>
          {data.map((page, index) => (
            <tr key={index}>
              <td className="url-cell">{page.pageUrl}</td>

              <td className={page.titlePresent ? "ok" : "error"}>
                {page.titlePresent ? "Yes" : "No"}
              </td>

              <td className={page.metaDescriptionPresent ? "ok" : "error"}>
                {page.metaDescriptionPresent ? "Yes" : "No"}
              </td>

              <td>{page.h1Count}</td>

              <td className={page.missingAltCount > 0 ? "error" : "ok"}>
                {page.missingAltCount}
              </td>

              <td className={page.canonicalPresent ? "ok" : "error"}>
                {page.canonicalPresent ? "Yes" : "No"}
              </td>

              <td className={page.sitemapAccessible ? "ok" : "error"}>
                {page.sitemapAccessible ? "Yes" : "No"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SeoTable;
