

const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

function GameInfo({ timer, mistakes, correctMoves, onNewGame }) {
    return (
        <div className="game-info-panel">
            <div className="info-block timer">
                <span>KALAN SÜRE</span>
                <div className="info-value">{formatTime(timer)}</div>
            </div>
            <div className="info-block correct-moves">
                <span>DOĞRU HAMLE</span>
                <div className="info-value">{correctMoves}</div>
            </div>
            <div className="info-block mistakes">
                <span>HATALAR</span>
                <div className="info-value">{mistakes}</div>
            </div>
            <button onClick={onNewGame} className="new-game-btn">
                Yeni Oyun Başlat
            </button>
        </div>
    );
}

export default GameInfo;