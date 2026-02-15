import './LevelSelector.css';

interface LevelSelectorProps {
    levels: string[];
    activeLevel: string;
    onLevelChange: (level: string) => void;
}

export default function LevelSelector({ levels, activeLevel, onLevelChange }: LevelSelectorProps) {
    return (
        <div className="level-selector">
            {levels.map((level) => (
                <button
                    key={level}
                    className={`level-button ${activeLevel === level ? 'active' : ''}`}
                    onClick={() => onLevelChange(level)}
                >
                    <span>{level}</span>
                </button>
            ))}
        </div>
    );
}
