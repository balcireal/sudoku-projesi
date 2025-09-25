import { useState, useEffect, useCallback } from 'react';
import Board from './components/Board';
import GameInfo from './components/GameInfo';
import { generateSudoku, isBoardComplete } from './utils/sudokuLogic';
import Swal from 'sweetalert2';
import './styles/App.css';

const TOTAL_SECONDS = 600;

function App() {
  const [initialBoard, setInitialBoard] = useState(null);
  const [gameBoard, setGameBoard] = useState(null);
  const [solution, setSolution] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [correctMoves, setCorrectMoves] = useState(0);
  const [timer, setTimer] = useState(TOTAL_SECONDS);
  const [isGameOver, setIsGameOver] = useState(false);
  const [feedback, setFeedback] = useState({ key: null, status: '' });

  const showEndGameAlert = useCallback((won = false) => {
    setIsGameOver(true);
    Swal.fire({
      title: won ? 'Tebrikler!' : 'Süre Doldu!',
      html: `
                <p>${won ? "Sudoku'yu başarıyla tamamladınız!" : "Bir dahaki sefere daha hızlı ol!"}</p>
                <p><strong>Doğru Hamle:</strong> ${correctMoves}</p>
                <p><strong>Yanlış Hamle:</strong> ${mistakes}</p>
            `,
      icon: won ? 'success' : 'error',
      confirmButtonText: 'Yeni Oyun',
      confirmButtonColor: '#4a90e2'
    }).then((result) => {
      if (result.isConfirmed) {
        const { board, solution: newSolution } = generateSudoku(3);
        setInitialBoard(JSON.parse(JSON.stringify(board)));
        setGameBoard(board);
        setSolution(newSolution);
        setMistakes(0);
        setCorrectMoves(0);
        setTimer(TOTAL_SECONDS);
        setIsGameOver(false);
      }
    });
  }, [correctMoves, mistakes]);

  const startNewGame = useCallback(() => {
    const { board, solution: newSolution } = generateSudoku(3);
    setInitialBoard(JSON.parse(JSON.stringify(board)));
    setGameBoard(board);
    setSolution(newSolution);
    setMistakes(0);
    setCorrectMoves(0);
    setTimer(TOTAL_SECONDS);
    setIsGameOver(false);
  }, []);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  useEffect(() => {
    if (isGameOver) return;
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          showEndGameAlert(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isGameOver, showEndGameAlert]);

  useEffect(() => {
    if (gameBoard && isBoardComplete(gameBoard)) {
      if (JSON.stringify(gameBoard) === JSON.stringify(solution)) {
        showEndGameAlert(true);
      }
    }
  }, [gameBoard, solution, showEndGameAlert]);

  useEffect(() => {
    if (feedback.key) {
      const timer = setTimeout(() => {
        setFeedback({ key: null, status: '' });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleCellChange = (row, col, value) => {
    if (isGameOver) return;

    const newBoard = JSON.parse(JSON.stringify(gameBoard));
    const num = value === '' ? 0 : parseInt(value, 10);

    if (isNaN(num) || num < 0 || num > 9) return;

    if (newBoard[row][col] === num) return;

    const cellKey = `${row}-${col}`;
    if (num !== 0 && solution[row][col] === num) {
      setCorrectMoves(prev => prev + 1);
      setFeedback({ key: cellKey, status: 'correct' });
    } else if (num !== 0) {
      setMistakes(prev => prev + 1);
      setFeedback({ key: cellKey, status: 'wrong' });
    }

    newBoard[row][col] = num;
    setGameBoard(newBoard);
  };

  if (!gameBoard) {
    return <div className="loading-screen"><h1>Sudoku</h1><p>Oyun Yükleniyor...</p></div>;
  }

  return (
    <div className="app-container">
      <header>
        <h1>Sudoku</h1>
      </header>
      <main className="game-area">
        <Board
          board={gameBoard}
          initialBoard={initialBoard}
          onCellChange={handleCellChange}
          isGameOver={isGameOver}
          feedback={feedback}
        />
        <GameInfo
          timer={timer}
          mistakes={mistakes}
          correctMoves={correctMoves}
          onNewGame={startNewGame}
        />
      </main>
    </div>
  );
}

export default App;