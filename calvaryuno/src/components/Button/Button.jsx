function Button({ icon, text, backgroundColor, textColor, onClick }) {
  const buttonStyle = {
    backgroundColor: backgroundColor || "#f26419",
  };

  const contentStyle = {
    color: textColor || "#fff",
  };

  return (
    <button className="button" style={buttonStyle} onClick={onClick}>
      <span className="button_icon" style={contentStyle}>
        {icon}
      </span>
      <span className="button_text" style={contentStyle}>
        {text}
      </span>
    </button>
  );
}

export default Button;
