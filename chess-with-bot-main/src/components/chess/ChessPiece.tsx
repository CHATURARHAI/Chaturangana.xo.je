import { ChessPiece as ChessPieceType } from '@/types/chess';

interface ChessPieceProps {
  piece: ChessPieceType | null;
  size?: 'sm' | 'md' | 'lg';
}

const pieceSymbols = {
  white: {
    king: '♔',
    queen: '♕',
    rook: '♖',
    bishop: '♗',
    knight: '♘',
    pawn: '♙'
  },
  black: {
    king: '♚',
    queen: '♛',
    rook: '♜',
    bishop: '♝',
    knight: '♞',
    pawn: '♟'
  }
};

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl'
};

export const ChessPiece = ({ piece, size = 'lg' }: ChessPieceProps) => {
  if (!piece) return null;
  
  const symbol = pieceSymbols[piece.color][piece.type];
  
  return (
    <div className={`${sizeClasses[size]} select-none cursor-pointer transition-transform hover:scale-110 drop-shadow-sm`}>
      {symbol}
    </div>
  );
};