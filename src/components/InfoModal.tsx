import Modal from './Modal';
import './InfoModal.css';

interface InfoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function InfoModal({ isOpen, onClose }: InfoModalProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="About WordRise">
            <div className="info-content">
                <div className="app-version">
                    <img src="/vite.svg" alt="WordRise Logo" className="info-logo" />
                    <h3>WordRise</h3>
                    <p>Version 1.0.0</p>
                </div>

                <section>
                    <h4>What is WordRise?</h4>
                    <p>
                        WordRise is your daily companion for building a stronger English vocabulary.
                        It features words from the Oxford 3000™ list, curated by CEFR levels to match your proficiency.
                    </p>
                </section>

                <section>
                    <h4>Credits</h4>
                    <p>
                        Built with React, TypeScript, and Vite.
                        <br />
                        Data source: Oxford 3000™
                    </p>
                </section>

                <div className="info-footer">
                    <p>© {new Date().getFullYear()} WordRise</p>
                </div>
            </div>
        </Modal>
    );
}
