/**
 * Reusable Button component.
 * Used for performing actions like Submit, Edit, Delete, etc.
 */
const Button = (props) => {
  const { children, onClick } = props;

  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
