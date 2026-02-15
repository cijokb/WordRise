import './Footer.css';

interface FooterProps {
    dayNumber: number;
}

export default function Footer({ dayNumber }: FooterProps) {
    return (
        <footer className="app-footer">
            <div className="day-counter">
                <span className="day-label">Day</span>
                <span className="day-number">{dayNumber}</span>
            </div>
            <div className="footer-icons">
                <button className="icon-button" aria-label="Settings">
                    ⚙️
                </button>
                <button className="icon-button" aria-label="Info">
                    ℹ️
                </button>
            </div>
        </footer>
    );
}
