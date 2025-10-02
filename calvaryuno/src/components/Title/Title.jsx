function Title({ title, subtitle, color }) {
  return (
    <div className="title_container">
      <h1 className="title" style={{ color }}>
        {title}
      </h1>
      <p className="title_span" style={{ color }}>
        {subtitle}
      </p>
    </div>
  );
}

export default Title;
