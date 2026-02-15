import Modal from './Modal';
import './SettingsModal.css';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onResetProgress?: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const handleClearData = () => {
        if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Settings">
            <div className="settings-content">
                <section className="settings-section">
                    <h4>Data Management</h4>
                    <p className="settings-desc">Manage your local data and progress.</p>

                    <button className="danger-button" onClick={handleClearData}>
                        Clear All Data
                    </button>
                </section>

                <p className="settings-note">
                    Note: Theme settings are available directly in the header.
                </p>
            </div>
        </Modal>
    );
}
