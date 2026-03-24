import "./Overlay.css";

const Overlay = ({ closeModal, question, btnFun }) => {
  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>{question}</h3>

        <div className="modal-buttons">
          <button className="yesBtn" onClick={btnFun}>
            Yes
          </button>

          <button className="noBtn" onClick={closeModal}>
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default Overlay;
