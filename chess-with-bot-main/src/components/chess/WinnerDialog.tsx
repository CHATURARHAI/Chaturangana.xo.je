import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, Crown, HandMetal } from 'lucide-react';
import { PieceColor } from '@/types/chess';

interface WinnerDialogProps {
  isOpen: boolean;
  gameStatus: 'checkmate' | 'stalemate' | 'draw';
  winner?: PieceColor;
  onNewGame: () => void;
  onClose: () => void;
}

export const WinnerDialog = ({ isOpen, gameStatus, winner, onNewGame, onClose }: WinnerDialogProps) => {
  const getTitle = () => {
    if (gameStatus === 'checkmate' && winner) {
      return winner === 'white' ? 'You Win!' : 'Computer Wins!';
    }
    if (gameStatus === 'stalemate') {
      return "It's a Stalemate!";
    }
    return "Game Over!";
  };

  const getDescription = () => {
    if (gameStatus === 'checkmate' && winner) {
      return winner === 'white' 
        ? 'Congratulations! You checkmated the computer!' 
        : 'The computer has checkmated you. Better luck next time!';
    }
    if (gameStatus === 'stalemate') {
      return 'No legal moves available, but the king is not in check.';
    }
    return 'The game has ended.';
  };

  const getIcon = () => {
    if (gameStatus === 'checkmate' && winner === 'white') {
      return <Crown className="h-12 w-12 text-yellow-500" />;
    }
    if (gameStatus === 'checkmate' && winner === 'black') {
      return <Trophy className="h-12 w-12 text-red-500" />;
    }
    return <HandMetal className="h-12 w-12 text-blue-500" />;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md text-center bg-card/95 backdrop-blur-sm border-primary/20">
        <DialogHeader className="space-y-4">
          <div className="flex justify-center">
            {getIcon()}
          </div>
          <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            {getTitle()}
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            {getDescription()}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col gap-3 mt-6">
          <Button 
            onClick={onNewGame}
            className="w-full bg-gradient-primary hover:opacity-90 text-white shadow-glow"
          >
            Play Again
          </Button>
          <Button 
            onClick={onClose}
            variant="outline"
            className="w-full border-primary/20 hover:bg-primary/10"
          >
            Review Game
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};