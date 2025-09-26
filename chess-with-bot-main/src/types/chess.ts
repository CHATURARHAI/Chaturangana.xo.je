export type PieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';
export type PieceColor = 'white' | 'black';

export interface ChessPiece {
  type: PieceType;
  color: PieceColor;
}

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  from: Position;
  to: Position;
  piece: ChessPiece;
  captured?: ChessPiece;
  notation: string;
}

export type Board = (ChessPiece | null)[][];

export interface GameState {
  board: Board;
  currentTurn: PieceColor;
  selectedSquare: Position | null;
  possibleMoves: Position[];
  moveHistory: Move[];
  gameStatus: 'playing' | 'checkmate' | 'stalemate' | 'draw';
  winner?: PieceColor;
}