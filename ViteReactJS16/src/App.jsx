import { useState } from 'react';
import './App.css';
import Dialog from "./Dialog.jsx";

const App = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Окремий root дає модальному вікну накладатися поверх макета застосунку.
    const modalContainer = document.getElementById('modal-root');

    return (
        <div className="container">
            <h1 className="title">Приклад React Portals в Vite</h1>
            <button className="open-button" onClick={() => setIsModalOpen(true)}>
                Відчинити модальне вікно
            </button>
            <Dialog title={"Title"} message={"Text"} footer={["Yes", "No", "Maybe"]}
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    modalContainer={modalContainer}
            />
        </div>
    );
};

export default App;
