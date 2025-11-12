
/**
 * Modal component
 * Shows an overlay message for errors.
 */
const Modal = ({ message, reset }) => {

  return (
      <div
      className="d-flex justify-content-center align-items-center position-fixed top-0 start-0 w-100 h-100"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.4)"}}
    >
      <div
        className="bg-white border border-2  rounded-3 shadow-lg p-4 text-center"
        style={{width: "320px" }}
      >
        <p className="text-danger fw-semibold mb-3">{message}</p>
        <button className="btn btn-primary px-4" onClick={reset}>
          OK
        </button>
      </div>
    </div>
  );
}

export default Modal;
