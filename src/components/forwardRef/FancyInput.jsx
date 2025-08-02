import { useRef, forwardRef, useImperativeHandle } from "react";
import "./FancyInput.css";

const InputComponent = forwardRef((props, ref) => {
  const internalRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => {
      internalRef.current.focus();
    },
    shake: () => {
      internalRef.current.classList.add("shake");
      setTimeout(() => {
        internalRef.current.classList.remove("shake");
      }, 500);
    },
  }));

  return <input ref={internalRef} {...props} className="fancy-input" />;
});

InputComponent.displayName = "InputComponent";

const FancyInput = () => {
  const fancyInputRef = useRef();

  const handleFocusClick = () => {
    fancyInputRef.current.focus();
  };

  const handleShakeClick = () => {
    fancyInputRef.current.shake();
  };

  return (
    <div className="fancy-input-container">
      <InputComponent
        ref={fancyInputRef}
        placeholder="Input này có thể được focus từ bên ngoài"
      />
      <div className="button-group">
        <button onClick={handleFocusClick}>Focus Input</button>
        <button onClick={handleShakeClick} className="shake-button">
          Shake Input
        </button>
      </div>
    </div>
  );
};

export default FancyInput;
