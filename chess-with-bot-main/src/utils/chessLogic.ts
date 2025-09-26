import { Board, ChessPiece, Position, PieceType, PieceColor, Move } from '@/types/chess';

export const createInitialBoard = (): Board => {
  const board: Board = Array(8).fill(null).map(() => Array(8).fill(null));
  
  // Place pawns
  for (let col = 0; col < 8; col++) {
    board[1][col] = { type: 'pawn', color: 'black' };
    board[6][col] = { type: 'pawn', color: 'white' };
  }
  
  // Place other pieces
  const pieceOrder: PieceType[] = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
  
  for (let col = 0; col < 8; col++) {
    board[0][col] = { type: pieceOrder[col], color: 'black' };
    board[7][col] = { type: pieceOrder[col], color: 'white' };
  }
  
  return board;
};

export const isValidPosition = (pos: Position): boolean => {
  return pos.row >= 0 && pos.row < 8 && pos.col >= 0 && pos.col < 8;
};

export const getPieceAt = (board: Board, pos: Position): ChessPiece | null => {
  if (!isValidPosition(pos)) return null;
  return board[pos.row][pos.col];
};

export const isOpponentPiece = (piece1: ChessPiece | null, piece2: ChessPiece | null): boolean => {
  if (!piece1 || !piece2) return false;
  return piece1.color !== piece2.color;
};

export const getPossibleMoves = (board: Board, from: Position): Position[] => {
  const piece = getPieceAt(board, from);
  if (!piece) return [];
  
  const moves: Position[] = [];
  
  switch (piece.type) {
    case 'pawn':
      moves.push(...getPawnMoves(board, from, piece.color));
      break;
    case 'rook':
      moves.push(...getRookMoves(board, from, piece.color));
      break;
    case 'knight':
      moves.push(...getKnightMoves(board, from, piece.color));
      break;
    case 'bishop':
      moves.push(...getBishopMoves(board, from, piece.color));
      break;
    case 'queen':
      moves.push(...getQueenMoves(board, from, piece.color));
      break;
    case 'king':
      moves.push(...getKingMoves(board, from, piece.color));
      break;
  }
  
  return moves;
};

const getPawnMoves = (board: Board, from: Position, color: PieceColor): Position[] => {
  const moves: Position[] = [];
  const direction = color === 'white' ? -1 : 1;
  const startRow = color === 'white' ? 6 : 1;
  
  // Forward move
  const oneForward = { row: from.row + direction, col: from.col };
  if (isValidPosition(oneForward) && !getPieceAt(board, oneForward)) {
    moves.push(oneForward);
    
    // Two squares forward from starting position
    if (from.row === startRow) {
      const twoForward = { row: from.row + 2 * direction, col: from.col };
      if (isValidPosition(twoForward) && !getPieceAt(board, twoForward)) {
        moves.push(twoForward);
      }
    }
  }
  
  // Diagonal captures
  const captureLeft = { row: from.row + direction, col: from.col - 1 };
  const captureRight = { row: from.row + direction, col: from.col + 1 };
  
  if (isValidPosition(captureLeft)) {
    const piece = getPieceAt(board, captureLeft);
    if (piece && piece.color !== color) {
      moves.push(captureLeft);
    }
  }
  
  if (isValidPosition(captureRight)) {
    const piece = getPieceAt(board, captureRight);
    if (piece && piece.color !== color) {
      moves.push(captureRight);
    }
  }
  
  return moves;
};

const getRookMoves = (board: Board, from: Position, color: PieceColor): Position[] => {
  const moves: Position[] = [];
  const directions = [
    { row: 0, col: 1 }, { row: 0, col: -1 },
    { row: 1, col: 0 }, { row: -1, col: 0 }
  ];
  
  for (const dir of directions) {
    for (let i = 1; i < 8; i++) {
      const pos = { row: from.row + dir.row * i, col: from.col + dir.col * i };
      if (!isValidPosition(pos)) break;
      
      const piece = getPieceAt(board, pos);
      if (!piece) {
        moves.push(pos);
      } else {
        if (piece.color !== color) {
          moves.push(pos);
        }
        break;
      }
    }
  }
  
  return moves;
};

const getKnightMoves = (board: Board, from: Position, color: PieceColor): Position[] => {
  const moves: Position[] = [];
  const knightMoves = [
    { row: -2, col: -1 }, { row: -2, col: 1 },
    { row: -1, col: -2 }, { row: -1, col: 2 },
    { row: 1, col: -2 }, { row: 1, col: 2 },
    { row: 2, col: -1 }, { row: 2, col: 1 }
  ];
  
  for (const move of knightMoves) {
    const pos = { row: from.row + move.row, col: from.col + move.col };
    if (isValidPosition(pos)) {
      const piece = getPieceAt(board, pos);
      if (!piece || piece.color !== color) {
        moves.push(pos);
      }
    }
  }
  
  return moves;
};

const getBishopMoves = (board: Board, from: Position, color: PieceColor): Position[] => {
  const moves: Position[] = [];
  const directions = [
    { row: 1, col: 1 }, { row: 1, col: -1 },
    { row: -1, col: 1 }, { row: -1, col: -1 }
  ];
  
  for (const dir of directions) {
    for (let i = 1; i < 8; i++) {
      const pos = { row: from.row + dir.row * i, col: from.col + dir.col * i };
      if (!isValidPosition(pos)) break;
      
      const piece = getPieceAt(board, pos);
      if (!piece) {
        moves.push(pos);
      } else {
        if (piece.color !== color) {
          moves.push(pos);
        }
        break;
      }
    }
  }
  
  return moves;
};

const getQueenMoves = (board: Board, from: Position, color: PieceColor): Position[] => {
  return [...getRookMoves(board, from, color), ...getBishopMoves(board, from, color)];
};

const getKingMoves = (board: Board, from: Position, color: PieceColor): Position[] => {
  const moves: Position[] = [];
  const directions = [
    { row: -1, col: -1 }, { row: -1, col: 0 }, { row: -1, col: 1 },
    { row: 0, col: -1 }, { row: 0, col: 1 },
    { row: 1, col: -1 }, { row: 1, col: 0 }, { row: 1, col: 1 }
  ];
  
  for (const dir of directions) {
    const pos = { row: from.row + dir.row, col: from.col + dir.col };
    if (isValidPosition(pos)) {
      const piece = getPieceAt(board, pos);
      if (!piece || piece.color !== color) {
        moves.push(pos);
      }
    }
  }
  
  return moves;
};

export const makeMove = (board: Board, from: Position, to: Position): { newBoard: Board; capturedPiece?: ChessPiece } => {
  const newBoard = board.map(row => [...row]);
  const piece = getPieceAt(board, from);
  const capturedPiece = getPieceAt(board, to);
  
  if (!piece) throw new Error('No piece at from position');
  
  newBoard[to.row][to.col] = piece;
  newBoard[from.row][from.col] = null;
  
  return { newBoard, capturedPiece: capturedPiece || undefined };
};

export const positionToNotation = (pos: Position): string => {
  return String.fromCharCode(97 + pos.col) + (8 - pos.row);
};

export const createMoveNotation = (from: Position, to: Position, piece: ChessPiece, captured?: ChessPiece): string => {
  const pieceSymbol = piece.type === 'pawn' ? '' : piece.type.charAt(0).toUpperCase();
  const captureSymbol = captured ? 'x' : '';
  return `${pieceSymbol}${captureSymbol}${positionToNotation(to)}`;
};

// Check if a position is under attack by the opponent
export const isPositionUnderAttack = (board: Board, position: Position, byColor: PieceColor): boolean => {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === byColor) {
        const moves = getPossibleMoves(board, { row, col });
        if (moves.some(move => move.row === position.row && move.col === position.col)) {
          return true;
        }
      }
    }
  }
  return false;
};

// Find the king's position
export const findKing = (board: Board, color: PieceColor): Position | null => {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.type === 'king' && piece.color === color) {
        return { row, col };
      }
    }
  }
  return null;
};

// Check if the king is in check
export const isInCheck = (board: Board, color: PieceColor): boolean => {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  return isPositionUnderAttack(board, kingPos, color === 'white' ? 'black' : 'white');
};

// Get all legal moves for a color (excluding moves that put own king in check)
export const getAllLegalMoves = (board: Board, color: PieceColor): { from: Position; to: Position }[] => {
  const legalMoves: { from: Position; to: Position }[] = [];
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === color) {
        const from = { row, col };
        const possibleMoves = getPossibleMoves(board, from);
        
        for (const to of possibleMoves) {
          // Try the move
          const { newBoard } = makeMove(board, from, to);
          // Check if this move puts own king in check
          if (!isInCheck(newBoard, color)) {
            legalMoves.push({ from, to });
          }
        }
      }
    }
  }
  
  return legalMoves;
};

// Check for checkmate or stalemate
export const getGameStatus = (board: Board, color: PieceColor): { status: 'playing' | 'checkmate' | 'stalemate'; winner?: PieceColor } => {
  const legalMoves = getAllLegalMoves(board, color);
  const inCheck = isInCheck(board, color);
  
  if (legalMoves.length === 0) {
    if (inCheck) {
      return { status: 'checkmate', winner: color === 'white' ? 'black' : 'white' };
    } else {
      return { status: 'stalemate' };
    }
  }
  
  return { status: 'playing' };
};

// Simple computer AI - picks a random legal move, but prefers captures
export const getComputerMove = (board: Board, color: PieceColor): { from: Position; to: Position } | null => {
  const legalMoves = getAllLegalMoves(board, color);
  if (legalMoves.length === 0) return null;
  
  // Separate capturing moves from non-capturing moves
  const capturingMoves = legalMoves.filter(move => {
    const targetPiece = getPieceAt(board, move.to);
    return targetPiece !== null;
  });
  
  // Prefer capturing moves
  const movesToChooseFrom = capturingMoves.length > 0 ? capturingMoves : legalMoves;
  
  // Pick a random move from the preferred set
  const randomIndex = Math.floor(Math.random() * movesToChooseFrom.length);
  return movesToChooseFrom[randomIndex];
};