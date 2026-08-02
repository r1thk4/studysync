import ReactDOM from "react-dom";
import { useModal } from "../../hooks/useModal";

export const ModalContainer = () => {
  const { modals, closeModal } = useModal();
  if (modals.length === 0) return null; 

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {modals.map((modal) => (
        <modal.components
          key={modal.id}
          id={modal.id}
          onClose={() => closeModal(modal.id)}
          {...modal.props}
        />
      ))}
    </div>,
    document.body,
  );
};

export default ModalContainer;
