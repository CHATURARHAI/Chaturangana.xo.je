import { PieceColor, Move } from '@/types/chess';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw, Crown } from 'lucide-react';

interface GameInfoProps {
  currentTurn: PieceColor;
  moveHistory: Move[];
  gameStatus: string;
  winner?: PieceColor;
  onNewGame: () => void;
}

export const GameInfo = ({
  currentTurn,
  moveHistory,
  gameStatus,
  winner,
  onNewGame
}: GameInfoProps) => {
  return (
    <div className="space-y-6">
      {/* Game Status */}
      <Card className="bg-gradient-card border-border/50 p-6">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Game Status</h2>
          </div>
          
          {gameStatus === 'playing' ? (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Current Turn</p>
              <div className="flex items-center justify-center gap-2">
                <div className={`w-4 h-4 rounded-full ${
                  currentTurn === 'white' ? 'bg-chess-light border-2 border-chess-dark' : 'bg-chess-dark border-2 border-chess-light'
                }`} />
                <span className="font-semibold capitalize text-lg">
                  {currentTurn}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-lg font-semibold text-primary">
                {gameStatus === 'checkmate' ? 'Checkmate!' : 
                 gameStatus === 'stalemate' ? 'Stalemate!' : 'Draw!'}
              </p>
              {winner && (
                <p className="text-muted-foreground">
                  <span className="capitalize font-medium">{winner}</span> wins!
                </p>
              )}
            </div>
          )}
          
          <Button 
            onClick={onNewGame}
            className="bg-gradient-primary hover:opacity-90 transition-opacity"
            size="sm"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            New Game
          </Button>
        </div>
      </Card>

      {/* Move History */}
      <Card className="bg-gradient-card border-border/50 p-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-center">Move History</h3>
          <div className="max-h-64 overflow-y-auto space-y-1">
            {moveHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No moves yet
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2 text-sm">
                {moveHistory.map((move, index) => (
                  <div 
                    key={index}
                    className="bg-muted/20 rounded px-2 py-1 text-center font-mono"
                  >
                    <span className="text-muted-foreground mr-1">
                      {Math.floor(index / 2) + 1}.
                    </span>
                    {move.notation}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};