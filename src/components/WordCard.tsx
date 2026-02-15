import type { Word } from '../data/word-list-types';
import './WordCard.css';

interface WordCardProps {
    word: Word;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

export default function WordCard({ word, isFavorite, onToggleFavorite }: WordCardProps) {
    return (
        <div className="word-card">
            <div className="word-header">
                <div className="word-main">
                    <h2 className="word-text">{word.word}</h2>
                    <p className="word-pos">{word.pos}</p>
                </div>
                <button
                    className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
                    onClick={onToggleFavorite}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    {isFavorite ? '⭐' : '☆'}
                </button>
            </div>

            {word.definition && (
                <div className="word-section">
                    <p className="word-definition">{word.definition}</p>
                </div>
            )}

            {word.example && (
                <div className="word-section">
                    <p className="word-example">"{word.example}"</p>
                </div>
            )}

            {word.pronunciation && (
                <div className="word-section pronunciation-section">
                    <span className="pronunciation">{word.pronunciation}</span>
                </div>
            )}
        </div>
    );
}
