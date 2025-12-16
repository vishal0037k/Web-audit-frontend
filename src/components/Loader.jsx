const Loader = ({ text = "Auditing website, please wait..." }) => {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p>{text}</p>
    </div>
  );
};

export default Loader;
