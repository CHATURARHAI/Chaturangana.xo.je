import { ChessPiece } from './ChessPiece';
import { ChessPiece as ChessPieceType, Position } from '@/types/chess';
import { cn } from '@/lib/utils';

interface ChessSquareProps {
  piece: ChessPieceType | null;
  position: Position;
  isLight: boolean;
  isSelected: boolean;
  isPossibleMove: boolean;
  isLastMove: boolean;
  onClick: (position: Position) => void;
}

export const ChessSquare = ({
  piece,
  position,
  isLight,
  isSelected,
  isPossibleMove,
  isLastMove,
  onClick
}: ChessSquareProps) => {
  return (
    <div
      className={cn(
        "relative w-16 h-16 flex items-center justify-center cursor-pointer transition-all duration-200",
        isLight ? "bg-chess-light" : "bg-chess-dark",
        isSelected && "bg-chess-selected ring-2 ring-chess-selected/50",
        isLastMove && "bg-chess-highlight/30",
        "hover:brightness-110"
      )}
      onClick={() => onClick(position)}
    >
      <ChessPiece piece={piece} />
      
      {isPossibleMove && (
        <div className={cn(
          "absolute inset-0 flex items-center justify-center",
          piece ? "ring-4 ring-chess-possible ring-inset rounded-lg" : ""
        )}>
          {!piece && (
            <div className="w-6 h-6 bg-chess-possible rounded-full opacity-60" />
          )}
        </div>
      )}
      
      {/* Coordinates */}
      {position.row === 7 && (
        <div className="absolute bottom-1 right-1 text-xs font-medium text-foreground/60 select-none">
          {String.fromCharCode(97 + position.col)}
        </div>
      )}
      {position.col === 0 && (
        <div className="absolute top-1 left-1 text-xs font-medium text-foreground/60 select-none">
          {8 - position.row}
        </div>
      )}
    </div>
  );
};