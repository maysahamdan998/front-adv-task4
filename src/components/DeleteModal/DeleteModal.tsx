import React from "react";
import "./DeleteModal.css";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null; 

  return (
    <div className="fx-modal-overlay">
      <div className="fx-modal-card">
        <h2 className="fx-modal-text">ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?</h2>
        <div className="fx-modal-buttons">
          <button className="fx-btn-modal-yes" onClick={onConfirm}>
            Yes
          </button>
          <button className="fx-btn-modal-no" onClick={onClose}>
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;