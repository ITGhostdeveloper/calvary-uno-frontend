function Subtitle({ subtitle, color }) {
  return (
    <div className="section-subtitle">
      <h2 className="section-subtitle__text" style={{ color }}>
        {subtitle}
      </h2>
    </div>
  );
}

export default Subtitle;
