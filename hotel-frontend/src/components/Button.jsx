

// style wrapper around button html element
const Button = (props) => {
  const { children, onClick } = props;

  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
