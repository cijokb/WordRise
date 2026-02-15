import './Header.css';

interface HeaderProps {
    onThemeToggle: () => void;
    theme: 'light' | 'dark';
}

export default function Header({ onThemeToggle, theme }: HeaderProps) {
    return (
        <header className="app-header">
            <div className="header-content">
                <h1 className="app-title">WordRise</h1>
                <p className="app-subtitle">Learn a new word every day</p>
            </div>
            <button
                className="theme-toggle"
                onClick={onThemeToggle}
                aria-label="Toggle theme"
            >
                {theme === 'light' ? '🌙' : '☀️'}
            </button>
        </header>
    );
}
