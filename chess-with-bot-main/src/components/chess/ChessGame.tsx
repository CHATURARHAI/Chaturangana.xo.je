import { useState, useCallback, useEffect } from 'react';
import { GameState, Position, ChessPiece, Move } from '@/types/chess';
import { 
  createInitialBoard, 
  getPossibleMoves, 
  makeMove, 
  positionToNotation, 
  createMoveNotation,
  getPieceAt,
  getGameStatus,
  getComputerMove
} from '@/utils/chessLogic';
import { ChessBoard } from './ChessBoard';
import { GameInfo } from './GameInfo';
import { PlayerInfo } from './PlayerInfo';
import { WinnerDialog } from './WinnerDialog';
import { useToast } from '@/hooks/use-toast';

export const ChessGame = () => {
  const { toast } = useToast();
  
  const [gameState, setGameState] = useState<GameState>({
    board: createInitialBoard(),
    currentTurn: 'white',
    selectedSquare: null,
    possibleMoves: [],
    moveHistory: [],
    gameStatus: 'playing'
  });
  
  const [capturedPieces, setCapturedPieces] = useState<{
    white: ChessPiece[];
    black: ChessPiece[];
  }>({
    white: [],
    black: []
  });
  
  const [lastMove, setLastMove] = useState<{ from: Position; to: Position } | null>(null);
  const [showWinnerDialog, setShowWinnerDialog] = useState(false);
  const [isComputerThinking, setIsComputerThinking] = useState(false);
  
  const handleSquareClick = useCallback((position: Position) => {
    const { board, selectedSquare, currentTurn, possibleMoves } = gameState;
    
    // If no square is selected, select this square if it has a piece of the current player
    if (!selectedSquare) {
      const piece = getPieceAt(board, position);
      if (piece && piece.color === currentTurn) {
        const moves = getPossibleMoves(board, position);
        setGameState(prev => ({
          ...prev,
          selectedSquare: position,
          possibleMoves: moves
        }));
      }
      return;
    }
    
    // If clicking the same square, deselect
    if (selectedSquare.row === position.row && selectedSquare.col === position.col) {
      setGameState(prev => ({
        ...prev,
        selectedSquare: null,
        possibleMoves: []
      }));
      return;
    }
    
    // If clicking on another piece of the same color, select that piece instead
    const clickedPiece = getPieceAt(board, position);
    if (clickedPiece && clickedPiece.color === currentTurn) {
      const moves = getPossibleMoves(board, position);
      setGameState(prev => ({
        ...prev,
        selectedSquare: position,
        possibleMoves: moves
      }));
      return;
    }
    
    // Check if this is a valid move
    const isValidMove = possibleMoves.some(
      move => move.row === position.row && move.col === position.col
    );
    
    if (isValidMove) {
      const selectedPiece = getPieceAt(board, selectedSquare);
      if (!selectedPiece) return;
      
      const { newBoard, capturedPiece } = makeMove(board, selectedSquare, position);
      
      // Update captured pieces
      if (capturedPiece) {
        setCapturedPieces(prev => ({
          ...prev,
          [currentTurn]: [...prev[currentTurn], capturedPiece]
        }));
      }
      
      // Create move notation
      const moveNotation = createMoveNotation(selectedSquare, position, selectedPiece, capturedPiece);
      
      const newMove: Move = {
        from: selectedSquare,
        to: position,
        piece: selectedPiece,
        captured: capturedPiece,
        notation: moveNotation
      };
      
      setLastMove({ from: selectedSquare, to: position });
      
      const nextTurn = currentTurn === 'white' ? 'black' : 'white';
      const gameStatus = getGameStatus(newBoard, nextTurn);
      
      setGameState(prev => ({
        ...prev,
        board: newBoard,
        currentTurn: nextTurn,
        selectedSquare: null,
        possibleMoves: [],
        moveHistory: [...prev.moveHistory, newMove],
        gameStatus: gameStatus.status,
        winner: gameStatus.winner
      }));
      
      // Show winner dialog if game ended
      if (gameStatus.status !== 'playing') {
        setTimeout(() => setShowWinnerDialog(true), 500);
      }
      
      if (capturedPiece) {
        toast({
          title: "Piece Captured!",
          description: `${currentTurn} captured a ${capturedPiece.type}`,
          duration: 2000
        });
      }
    } else {
      // Invalid move, deselect
      setGameState(prev => ({
        ...prev,
        selectedSquare: null,
        possibleMoves: []
      }));
    }
  }, [gameState, toast]);
  
  // Computer move logic
  useEffect(() => {
    if (gameState.currentTurn === 'black' && gameState.gameStatus === 'playing' && !isComputerThinking) {
      setIsComputerThinking(true);
      
      // Add delay for better UX
      const timeout = setTimeout(() => {
        const computerMove = getComputerMove(gameState.board, 'black');
        
        if (computerMove) {
          const selectedPiece = getPieceAt(gameState.board, computerMove.from);
          if (selectedPiece) {
            const { newBoard, capturedPiece } = makeMove(gameState.board, computerMove.from, computerMove.to);
            
            // Update captured pieces
            if (capturedPiece) {
              setCapturedPieces(prev => ({
                ...prev,
                black: [...prev.black, capturedPiece]
              }));
            }
            
            const moveNotation = createMoveNotation(computerMove.from, computerMove.to, selectedPiece, capturedPiece);
            const newMove: Move = {
              from: computerMove.from,
              to: computerMove.to,
              piece: selectedPiece,
              captured: capturedPiece,
              notation: moveNotation
            };
            
            setLastMove({ from: computerMove.from, to: computerMove.to });
            
            const gameStatus = getGameStatus(newBoard, 'white');
            
            setGameState(prev => ({
              ...prev,
              board: newBoard,
              currentTurn: 'white',
              selectedSquare: null,
              possibleMoves: [],
              moveHistory: [...prev.moveHistory, newMove],
              gameStatus: gameStatus.status,
              winner: gameStatus.winner
            }));
            
            if (capturedPiece) {
              toast({
                title: "Computer Captured!",
                description: `Computer captured your ${capturedPiece.type}`,
                duration: 2000
              });
            }
            
            // Show winner dialog if game ended
            if (gameStatus.status !== 'playing') {
              setTimeout(() => setShowWinnerDialog(true), 500);
            }
          }
        }
        
        setIsComputerThinking(false);
      }, Math.random() * 1000 + 500); // Random delay between 500-1500ms
      
      return () => clearTimeout(timeout);
    }
  }, [gameState.currentTurn, gameState.gameStatus, gameState.board, isComputerThinking, toast]);
  
  const handleNewGame = useCallback(() => {
    setGameState({
      board: createInitialBoard(),
      currentTurn: 'white',
      selectedSquare: null,
      possibleMoves: [],
      moveHistory: [],
      gameStatus: 'playing'
    });
    setCapturedPieces({ white: [], black: [] });
    setLastMove(null);
    setShowWinnerDialog(false);
    setIsComputerThinking(false);
    
    toast({
      title: "New Game Started",
      description: "Good luck!",
      duration: 2000
    });
  }, [toast]);
  
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Chess Master
          </h1>
          <p className="text-muted-foreground">
            Play chess against the computer with beautiful interface
          </p>
          {isComputerThinking && (
            <div className="mt-2 flex items-center justify-center gap-2 text-sm text-primary">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent"></div>
              Computer is thinking...
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Left Sidebar - Computer Player Info */}
          <div className="lg:col-span-1 space-y-4">
            <PlayerInfo
              color="black"
              isCurrentTurn={gameState.currentTurn === 'black'}
              capturedPieces={capturedPieces.black}
              playerName="Computer"
            />
          </div>
          
          {/* Center - Chess Board */}
          <div className="lg:col-span-2 flex justify-center">
            <ChessBoard
              board={gameState.board}
              selectedSquare={gameState.selectedSquare}
              possibleMoves={gameState.possibleMoves}
              lastMove={lastMove}
              onSquareClick={handleSquareClick}
            />
          </div>
          
          {/* Right Sidebar - Game Info and Human Player */}
          <div className="lg:col-span-1 space-y-4">
            <PlayerInfo
              color="white"
              isCurrentTurn={gameState.currentTurn === 'white'}
              capturedPieces={capturedPieces.white}
              playerName="You"
            />
            
            <GameInfo
              currentTurn={gameState.currentTurn}
              moveHistory={gameState.moveHistory}
              gameStatus={gameState.gameStatus}
              winner={gameState.winner}
              onNewGame={handleNewGame}
            />
          </div>
        </div>
        
        <WinnerDialog
          isOpen={showWinnerDialog}
          gameStatus={gameState.gameStatus as 'checkmate' | 'stalemate' | 'draw'}
          winner={gameState.winner}
          onNewGame={handleNewGame}
          onClose={() => setShowWinnerDialog(false)}
        />
      </div>
    </div>
  );
};