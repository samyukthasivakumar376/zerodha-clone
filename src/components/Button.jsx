// Module 2: reusable button component
function Button({ children, variant = "primary", href = "#", ...rest }) {
  return (
    <a href={href} className={`btn btn-${variant}`} {...rest}>
      {children}
    </a>
  );
}

export default Button;
