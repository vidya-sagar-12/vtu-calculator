import "./loader.css";

export default function Loader({ loading }) {
  if (!loading) return null;

  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="loader-ring"></div>
        <p className="loader-text">Loading...</p>
      </div>
    </div>
  );
}
