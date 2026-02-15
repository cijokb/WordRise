import './Footer.css';

interface FooterProps {
    streak: number;
    onSettingsClick: () => void;
    onInfoClick: () => void;
}

export default function Footer({ streak, onSettingsClick, onInfoClick }: FooterProps) {
    return (
        <footer className="app-footer">
            <div className="day-counter">
                <span className="day-label">Streak</span>
                <span className="day-number">🔥 {streak}</span>
            </div>
            <div className="footer-icons">
                <button
                    className="icon-button"
                    aria-label="Settings"
                    onClick={onSettingsClick}
                >
                    ⚙️
                </button>
                <button
                    className="icon-button"
                    aria-label="Info"
                    onClick={onInfoClick}
                >
                    ℹ️
                </button>
            </div>
        </footer>
    );
}
