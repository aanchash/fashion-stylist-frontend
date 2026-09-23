function Loader({ stepText }) {
  return (
    <div className="loader-state" role="status">
      <div className="loader-animation">
        <div className="loader-hanger-wrap">
          <span className="loader-hanger" aria-hidden="true">👗</span>
        </div>
        <div className="loader-bars">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="loader-bar" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
      </div>
      <span className="loader-step" aria-live="polite">{stepText}</span>
      <div className="loader-bar-bg">
        <div className="loader-bar-fill" />
      </div>
      <p className="loader-subtext">This usually takes a few seconds...</p>
    </div>
  );
}

export default Loader;
