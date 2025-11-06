
import Button from './Button';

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
