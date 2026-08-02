import { useState } from "react";
import ModalContext from "./ModalContext";

const ModalProvider = ({ children }) => {
    const [modals, setModals] = useState([]);

    const openModal = (id, components, props = {}) => {
        const newModal = {
            "id": id,
            "components": components,
            "props": props
        }
        setModals([...modals, newModal]);
    };

    const closeModal = (id) => {
        setModals(modals.filter(modal => modal.id !== id));
    };

    return (
        <ModalContext.Provider value={{ openModal, closeModal, modals }}> {children} </ModalContext.Provider>
    );
};

export default ModalProvider;