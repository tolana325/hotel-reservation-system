import Button from './Button';

/**
 * Modal component
 * Shows an overlay message for errors
 */
const Modal = (props) => {
  const { message, reset } = props;

  return (
    <div>
      <div>
        {message}
        <Button onClick={reset}>OK</Button>
      </div>
    </div>
  );
}

export default Modal;
