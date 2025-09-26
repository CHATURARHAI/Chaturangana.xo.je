import { PieceColor, ChessPiece } from '@/types/chess';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Timer } from 'lucide-react';

interface PlayerInfoProps {
  color: PieceColor;
  isCurrentTurn: boolean;
  capturedPieces: ChessPiece[];
  playerName?: string;
  timeRemaining?: string;
}

export const PlayerInfo = ({
  color,
  isCurrentTurn,
  capturedPieces,
  playerName = color === 'white' ? 'You' : 'Computer',
  timeRemaining = '10:00'
}: PlayerInfoProps) => {
  const pieceValues = { pawn: 1, knight: 3, bishop: 3, rook: 5, queen: 9, king: 0 };
  const capturedValue = capturedPieces.reduce((sum, piece) => sum + pieceValues[piece.type], 0);
  
  return (
    <Card className={`bg-gradient-card border-border/50 p-4 transition-all duration-300 ${
      isCurrentTurn ? 'ring-2 ring-primary/50 shadow-lg' : ''
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src="" />
            <AvatarFallback className={`${
              color === 'white' ? 'bg-chess-light text-chess-dark' : 'bg-chess-dark text-chess-light'
            }`}>
              <User className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          
          <div>
            <p className="font-semibold text-sm">{playerName}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <div className={`w-2 h-2 rounded-full ${
                color === 'white' ? 'bg-chess-light border border-chess-dark' : 'bg-chess-dark border border-chess-light'
              }`} />
              <span className="capitalize">{color}</span>
            </div>
          </div>
        </div>
        
        <div className="text-right space-y-1">
          <div className="flex items-center gap-1 text-sm">
            <Timer className="w-3 h-3 text-muted-foreground" />
            <span className="font-mono">{timeRemaining}</span>
          </div>
          {capturedValue > 0 && (
            <div className="text-xs text-primary font-semibold">
              +{capturedValue}
            </div>
          )}
        </div>
      </div>
      
      {/* Captured Pieces */}
      {capturedPieces.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border/30">
          <div className="flex flex-wrap gap-1">
            {capturedPieces.map((piece, index) => (
              <div key={index} className="text-sm opacity-60">
                {color === 'white' ? 
                  (piece.color === 'black' ? '♟♞♝♜♛♚'[['pawn', 'knight', 'bishop', 'rook', 'queen', 'king'].indexOf(piece.type)] : '') :
                  (piece.color === 'white' ? '♙♘♗♖♕♔'[['pawn', 'knight', 'bishop', 'rook', 'queen', 'king'].indexOf(piece.type)] : '')
                }
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};