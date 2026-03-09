import { useState } from 'react'

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] }
    }
  }
  return null
}

function Square({ value, onClick, isWinning }) {
  return (
    <button
      className={`square${isWinning ? ' winning' : ''}${value ? ` square-${value.toLowerCase()}` : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  )
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const result = calculateWinner(squares)
  const winner = result?.player
  const winningLine = result?.line || []
  const isDraw = !winner && squares.every(Boolean)

  let status
  if (winner) {
    status = `${winner} wins!`
  } else if (isDraw) {
    status = "It's a draw!"
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`
  }

  function handleClick(i) {
    if (squares[i] || winner) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)
    setXIsNext(!xIsNext)
  }

  function handleRestart() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>
      <div className={`status ${winner ? 'status-win' : ''} ${isDraw ? 'status-draw' : ''}`}>
        {status}
      </div>
      <div className="board">
        {squares.map((value, i) => (
          <Square
            key={i}
            value={value}
            onClick={() => handleClick(i)}
            isWinning={winningLine.includes(i)}
          />
        ))}
      </div>
      <button className="restart" onClick={handleRestart}>
        Restart Game
      </button>
    </div>
  )
}
