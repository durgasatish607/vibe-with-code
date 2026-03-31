import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;
const SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const snakeRef = useRef<Point[]>([{ x: 10, y: 10 }]);
  const foodRef = useRef<Point>({ x: 15, y: 15 });
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const gameLoopRef = useRef<number | null>(null);

  const spawnFood = useCallback((snake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const startGame = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    foodRef.current = spawnFood(snakeRef.current);
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  const stopGame = () => {
    setIsPlaying(false);
    setGameOver(true);
    if (score > highScore) setHighScore(score);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dirRef.current.y === 0) nextDirRef.current = { x: 0, y: -1 };
          e.preventDefault();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dirRef.current.y === 0) nextDirRef.current = { x: 0, y: 1 };
          e.preventDefault();
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dirRef.current.x === 0) nextDirRef.current = { x: -1, y: 0 };
          e.preventDefault();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dirRef.current.x === 0) nextDirRef.current = { x: 1, y: 0 };
          e.preventDefault();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      // Clear canvas
      ctx.fillStyle = '#09090b'; // zinc-950
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Draw grid (optional, for neon effect)
      ctx.strokeStyle = '#27272a'; // zinc-800
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= CANVAS_SIZE; i += CELL_SIZE) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, CANVAS_SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(CANVAS_SIZE, i);
        ctx.stroke();
      }

      // Draw Food
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#d946ef'; // fuchsia-500
      ctx.fillStyle = '#d946ef';
      ctx.fillRect(foodRef.current.x * CELL_SIZE + 2, foodRef.current.y * CELL_SIZE + 2, CELL_SIZE - 4, CELL_SIZE - 4);

      // Draw Snake
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#22d3ee'; // cyan-400
      ctx.fillStyle = '#22d3ee';
      snakeRef.current.forEach((segment, index) => {
        if (index === 0) {
          ctx.fillStyle = '#67e8f9'; // head slightly lighter
        } else {
          ctx.fillStyle = '#22d3ee';
        }
        ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
      });
      
      // Reset shadow for next frame
      ctx.shadowBlur = 0;
    };

    const update = () => {
      dirRef.current = nextDirRef.current;
      const head = snakeRef.current[0];
      const newHead = {
        x: head.x + dirRef.current.x,
        y: head.y + dirRef.current.y,
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        stopGame();
        return;
      }

      // Check self collision
      if (snakeRef.current.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        stopGame();
        return;
      }

      const newSnake = [newHead, ...snakeRef.current];

      // Check food collision
      if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
        setScore(s => s + 10);
        foodRef.current = spawnFood(newSnake);
      } else {
        newSnake.pop();
      }

      snakeRef.current = newSnake;
      draw();
    };

    gameLoopRef.current = window.setInterval(update, SPEED);
    
    // Initial draw
    draw();

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPlaying, spawnFood, score, highScore]);

  // Draw initial state when not playing
  useEffect(() => {
    if (isPlaying) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#22d3ee';
    ctx.fillStyle = '#22d3ee';
    snakeRef.current.forEach((segment) => {
      ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
    });
  }, [isPlaying]);

  return (
    <div className="flex flex-col items-center p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur-sm">
      <div className="flex justify-between w-full mb-4 px-2">
        <div className="flex flex-col">
          <span className="text-zinc-400 text-xs font-bold tracking-wider uppercase">Score</span>
          <span className="text-2xl font-black text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-zinc-400 text-xs font-bold tracking-wider uppercase">High Score</span>
          <span className="text-2xl font-black text-fuchsia-500 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]">{highScore}</span>
        </div>
      </div>
      
      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="bg-zinc-950 rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-zinc-800"
        />
        
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center">
            {gameOver && (
              <h2 className="text-3xl font-black text-red-500 mb-4 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] uppercase tracking-widest">
                System Failure
              </h2>
            )}
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-full font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
            >
              {gameOver ? <RotateCcw size={20} /> : <Play size={20} />}
              {gameOver ? 'Reboot' : 'Initialize'}
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-zinc-500 text-xs uppercase tracking-widest font-semibold flex gap-4">
        <span>[W][A][S][D] or Arrows to move</span>
      </div>
    </div>
  );
}
