import React from 'react';

function Board({ board, initialBoard, onCellChange, isGameOver, feedback }) {
    const handleChange = (e, row, col) => {
        const value = e.target.value.slice(-1);
        onCellChange(row, col, value);
    };

    return (
        <div className="sudoku-board">
            {board.map((row, rowIndex) => (
                <React.Fragment key={rowIndex}>
                    {row.map((cell, colIndex) => {
                        const isInitial = initialBoard[rowIndex][colIndex] !== 0;
                        const cellKey = `${rowIndex}-${colIndex}`;

                        let classNames = 'sudoku-cell';
                        if (isInitial) classNames += ' initial-cell';
                        if ((colIndex + 1) % 3 === 0 && colIndex < 8) classNames += ' grid-col-divider';
                        if ((rowIndex + 1) % 3 === 0 && rowIndex < 8) classNames += ' grid-row-divider';
                        if (feedback.key === cellKey) {
                            classNames += feedback.status === 'correct' ? ' correct-flash' : ' wrong-flash';
                        }

                        return (
                            <input
                                key={colIndex}
                                type="tel"
                                className={classNames}
                                value={cell === 0 ? '' : cell}
                                onChange={(e) => handleChange(e, rowIndex, colIndex)}
                                readOnly={isInitial || isGameOver}
                                pattern="[1-9]"
                            />
                        );
                    })}
                </React.Fragment>
            ))}
        </div>
    );
}

export default Board;