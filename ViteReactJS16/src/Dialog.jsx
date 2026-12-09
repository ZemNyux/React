import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { createPortal } from 'react-dom';

function Dialog({ title, message, footer = [], isOpen, onClose, modalContainer }) {
    if (!isOpen || !modalContainer) return null;

    return createPortal((
        <div
            className="modal show"
            style={{ display: 'block' }}
        >
            <Modal.Dialog>
                <Modal.Header>
                    <Modal.Title>{title}</Modal.Title>
                    <button
                        type="button"
                        className="btn-close"
                        aria-label="Закрити"
                        onClick={onClose}
                    />
                </Modal.Header>

                <Modal.Body>
                    <p>{message}</p>
                </Modal.Body>

                <Modal.Footer>
                    {footer.map((item, index) => (
                        <Button
                            key={index}
                            variant="secondary"
                            onClick={onClose}
                        >
                            {item}
                        </Button>
                    ))}
                </Modal.Footer>
            </Modal.Dialog>
        </div>
    ), modalContainer);
}

export default Dialog;
