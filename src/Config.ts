export const GAME_CONFIG = {
  BOARD_SIZE: 9,
  BLOCK_SIZE: 3,
  MAX_MISTAKES: 3,
  DIFFICULTY_SETTINGS: {
    easy: { cellsToRemove: 40 },
    medium: { cellsToRemove: 50 },
    hard: { cellsToRemove: 60 }
  }
} as const;