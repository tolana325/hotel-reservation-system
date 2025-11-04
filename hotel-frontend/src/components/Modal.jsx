
import Button from './Button';

// style wrapper around a div html element to show a modal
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
