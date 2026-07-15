import { FaTimes } from "react-icons/fa";

const Modal = ({ title, children, onClose }) => {
  return (
    <div className="hs-edit-overlay">
      <div className="hs-edit-popup">

        <FaTimes
          className="hs-close-icon"
          onClick={onClose}
        />

        <h2 className="hs-edit-title">{title}</h2>

        {children}

      </div>
    </div>
  );
};

export default Modal;