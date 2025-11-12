/**
 * Card component
 * Displays a container with content inside a styled box
 */
const Card = ({ children }) => {
  return (
    <div
      className="card shadow-sm p-3 mb-4 text-center"
      style={{ width: "220px", minHeight: "230px" }}
    >
      {children}
    </div>
  );
};

export default Card;
