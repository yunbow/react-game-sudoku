import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Difficulty, CellNotes, ModalState, CellValue } from './types';
import { GAME_CONFIG } from '../../Config';
import {
  generateSudoku,
  formatTime,
  isBoardComplete,
  countErrors,
  createEmptyBoard
} from './sudokuLogic';

export const useSudokuGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    solution: createEmptyBoard(),
    initialBoard: createEmptyBoard(),
    selectedCell: null,
    mistakes: 0,
    timer: 0,
    timerInterval: null,
    isGameOver: false,
    noteMode: false
  });

  const [cellNotes, setCellNotes] = useState<Map<string, CellNotes>>(new Map());
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [message, setMessage] = useState('');
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: '',
    message: ''
  });

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  const showModal = useCallback((title: string, message: string) => {
    setModal({ isOpen: true, title, message });
  }, []);

  const closeModal = useCallback(() => {
    setModal(prev => ({ ...prev, isOpen: false }));
  }, []);

  const endGame = useCallback((isWin: boolean) => {
    const currentState = gameStateRef.current;
    if (currentState.timerInterval) {
      clearInterval(currentState.timerInterval);
    }

    setGameState(prev => ({ ...prev, isGameOver: true, timerInterval: null }));

    if (isWin) {
      showModal('ゲームクリア！', `おめでとうございます！時間: ${formatTime(currentState.timer)}`);
    } else {
      showModal('ゲームオーバー', 'ミスが3回になりました。');
    }
  }, [showModal]);

  const startNewGame = useCallback(() => {
    const { board, solution } = generateSudoku(difficulty);

    setGameState(prev => {
      if (prev.timerInterval) {
        clearInterval(prev.timerInterval);
      }

      const newState = {
        ...prev,
        board,
        solution,
        initialBoard: board.map(row => [...row]),
        selectedCell: null,
        mistakes: 0,
        timer: 0,
        isGameOver: false,
        noteMode: false,
        timerInterval: null
      };

      // タイマー開始
      const interval = setInterval(() => {
        setGameState(current => ({ ...current, timer: current.timer + 1 }));
      }, 1000);

      newState.timerInterval = interval as any;
      return newState;
    });

    setCellNotes(new Map());
    setMessage('');
  }, [difficulty]);

  const selectCell = useCallback((row: number, col: number) => {
    if (gameStateRef.current.isGameOver) return;
    setGameState(prev => ({ ...prev, selectedCell: { row, col } }));
  }, []);

  const checkGameCompletion = useCallback(() => {
    const currentState = gameStateRef.current;
    if (isBoardComplete(currentState.board, currentState.solution)) {
      setTimeout(() => endGame(true), 100);
    }
  }, [endGame]);

  const enterNumber = useCallback((number: CellValue) => {
    const currentState = gameStateRef.current;
    if (currentState.isGameOver || !currentState.selectedCell) return;

    const { row, col } = currentState.selectedCell;

    // 初期値のマスには入力できない
    if (currentState.initialBoard[row][col] !== 0) {
      setMessage('このマスは変更できません');
      return;
    }

    const key = `${row}-${col}`;

    if (currentState.noteMode) {
      // メモモード
      const currentNotes = cellNotes.get(key) || Array(9).fill(false);
      const newNotes = [...currentNotes];
      newNotes[number - 1] = !newNotes[number - 1];

      setCellNotes(prev => new Map(prev.set(key, newNotes)));

      // ノートがある場合は数字を消す
      if (currentState.board[row][col] !== 0) {
        setGameState(prev => {
          const newBoard = prev.board.map(r => [...r]);
          newBoard[row][col] = 0;
          return { ...prev, board: newBoard };
        });
      }
    } else {
      // 通常モード
      const currentValue = currentState.board[row][col];
      let newValue: CellValue;

      if (currentValue === number) {
        newValue = 0; // 同じ数字ならクリア
      } else {
        newValue = number; // 違う数字なら入力
      }

      setGameState(prev => {
        const newBoard = prev.board.map(r => [...r]);
        newBoard[row][col] = newValue;

        let newMistakes = prev.mistakes;

        // 入力が間違っている場合
        if (newValue !== 0 && newValue !== prev.solution[row][col]) {
          newMistakes++;
        }

        const updatedState = { ...prev, board: newBoard, mistakes: newMistakes };

        // ミスが3回になったらゲームオーバー
        if (newMistakes >= GAME_CONFIG.MAX_MISTAKES) {
          setTimeout(() => endGame(false), 100);
        }

        return updatedState;
      });

      // メモを消去
      setCellNotes(prev => {
        const newNotes = new Map(prev);
        newNotes.delete(key);
        return newNotes;
      });
    }

    setMessage('');

    // ゲーム完了チェック
    setTimeout(checkGameCompletion, 100);
  }, [cellNotes, endGame, checkGameCompletion]);

  const eraseNumber = useCallback(() => {
    const currentState = gameStateRef.current;
    if (currentState.isGameOver || !currentState.selectedCell) return;

    const { row, col } = currentState.selectedCell;

    // 初期値のマスには操作できない
    if (currentState.initialBoard[row][col] !== 0) {
      setMessage('このマスは変更できません');
      return;
    }

    setGameState(prev => {
      const newBoard = prev.board.map(r => [...r]);
      newBoard[row][col] = 0;
      return { ...prev, board: newBoard };
    });

    // メモを消去
    const key = `${row}-${col}`;
    setCellNotes(prev => {
      const newNotes = new Map(prev);
      newNotes.delete(key);
      return newNotes;
    });

    setMessage('');
  }, []);

  const showHint = useCallback(() => {
    const currentState = gameStateRef.current;
    if (currentState.isGameOver || !currentState.selectedCell) return;

    const { row, col } = currentState.selectedCell;

    // 初期値のマスまたは既に正解のマスにはヒントを出さない
    if (currentState.initialBoard[row][col] !== 0 ||
        currentState.board[row][col] === currentState.solution[row][col]) {
      setMessage('このマスはヒントが必要ありません');
      return;
    }

    // 正解を入力
    setGameState(prev => {
      const newBoard = prev.board.map(r => [...r]);
      newBoard[row][col] = prev.solution[row][col];
      return { ...prev, board: newBoard };
    });

    // メモを消去
    const key = `${row}-${col}`;
    setCellNotes(prev => {
      const newNotes = new Map(prev);
      newNotes.delete(key);
      return newNotes;
    });

    setMessage('');

    // ゲーム完了チェック
    setTimeout(checkGameCompletion, 100);
  }, [checkGameCompletion]);

  const toggleNoteMode = useCallback(() => {
    setGameState(prev => ({ ...prev, noteMode: !prev.noteMode }));
    const currentState = gameStateRef.current;
    setMessage(currentState.noteMode ? 'メモモードOFF' : 'メモモードON');
  }, []);

  const showSolution = useCallback(() => {
    if (window.confirm('解答を表示しますか？')) {
      setGameState(prev => ({
        ...prev,
        board: prev.solution.map(row => [...row])
      }));
      endGame(false);
    }
  }, [endGame]);

  const validateBoard = useCallback(() => {
    const currentState = gameStateRef.current;
    const errors = countErrors(currentState.board, currentState.solution);
    if (errors > 0) {
      showModal('確認結果', `${errors}箇所の間違いがあります。`);
    } else {
      showModal('確認結果', '現在の入力に間違いはありません！');
    }
  }, [showModal]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const currentState = gameStateRef.current;
    if (currentState.isGameOver || !currentState.selectedCell) return;

    const key = e.key;

    // 数字入力 (1-9)
    if (key >= '1' && key <= '9') {
      enterNumber(parseInt(key) as CellValue);
      return;
    }

    // 消去 (Backspace, Delete)
    if (key === 'Backspace' || key === 'Delete') {
      eraseNumber();
      return;
    }

    // 方向キーでセル移動
    const { row, col } = currentState.selectedCell;
    let newRow = row;
    let newCol = col;

    switch (key) {
      case 'ArrowUp':
        newRow = Math.max(0, row - 1);
        break;
      case 'ArrowDown':
        newRow = Math.min(GAME_CONFIG.BOARD_SIZE - 1, row + 1);
        break;
      case 'ArrowLeft':
        newCol = Math.max(0, col - 1);
        break;
      case 'ArrowRight':
        newCol = Math.min(GAME_CONFIG.BOARD_SIZE - 1, col + 1);
        break;
    }

    if (newRow !== row || newCol !== col) {
      selectCell(newRow, newCol);
    }
  }, [enterNumber, eraseNumber, selectCell]);

  // キーボードイベントリスナー
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  // ゲーム開始
  useEffect(() => {
    startNewGame();
  }, []);

  // クリーンアップ
  useEffect(() => {
    return () => {
      const currentState = gameStateRef.current;
      if (currentState.timerInterval) {
        clearInterval(currentState.timerInterval);
      }
    };
  }, []);

  return {
    gameState,
    cellNotes,
    difficulty,
    message,
    modal,
    startNewGame,
    selectCell,
    enterNumber,
    eraseNumber,
    showHint,
    toggleNoteMode,
    showSolution,
    validateBoard,
    setDifficulty,
    closeModal,
    formattedTimer: formatTime(gameState.timer)
  };
};