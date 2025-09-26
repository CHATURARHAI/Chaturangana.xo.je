import { Board, Position } from '@/types/chess';
import { ChessSquare } from './ChessSquare';

interface ChessBoardProps {
  board: Board;
  selectedSquare: Position | null;
  possibleMoves: Position[];
  lastMove?: { from: Position; to: Position } | null;
  onSquareClick: (position: Position) => void;
}

export const ChessBoard = ({
  board,
  selectedSquare,
  possibleMoves,
  lastMove,
  onSquareClick
}: ChessBoardProps) => {
  const isSquareSelected = (row: number, col: number): boolean => {
    return selectedSquare?.row === row && selectedSquare?.col === col;
  };
  
  const isPossibleMove = (row: number, col: number): boolean => {
    return possibleMoves.some(move => move.row === row && move.col === col);
  };
  
  const isLastMove = (row: number, col: number): boolean => {
    if (!lastMove) return false;
    return (lastMove.from.row === row && lastMove.from.col === col) ||
           (lastMove.to.row === row && lastMove.to.col === col);
  };
  
  return (
    <div className="bg-gradient-board p-6 rounded-xl shadow-2xl">
      <div className="bg-chess-board-border p-2 rounded-lg">
        <div className="grid grid-cols-8 gap-0 border-2 border-chess-board-border rounded-lg overflow-hidden">
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const position = { row: rowIndex, col: colIndex };
              const isLight = (rowIndex + colIndex) % 2 === 0;
              
              return (
                <ChessSquare
                  key={`${rowIndex}-${colIndex}`}
                  piece={piece}
                  position={position}
                  isLight={isLight}
                  isSelected={isSquareSelected(rowIndex, colIndex)}
                  isPossibleMove={isPossibleMove(rowIndex, colIndex)}
                  isLastMove={isLastMove(rowIndex, colIndex)}
                  onClick={onSquareClick}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};