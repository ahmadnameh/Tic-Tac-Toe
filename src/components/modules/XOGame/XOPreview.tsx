'use client'

import { useEffect, useState } from 'react'
import XOGrid from './XOGrid/XOGrid'
import { TXOCellValue, TPlayerSymbol } from '@/types/types'

const INITIAL_BOARD: TXOCellValue[][] = [
  ['', '', ''],
  ['', '', ''],
  ['', '', ''],
]

export type XOGameType = 'classic' | 'ultimate'

export default function XOPreview({ type }: { type: XOGameType }) {
  const [board, setBoard] = useState<TXOCellValue[][]>(() => INITIAL_BOARD.map((row) => [...row]))

  const [turn, setTurn] = useState<TPlayerSymbol>('X')

  const [cellToRemove, setCellToRemove] = useState<[number, number] | null>(null)

  const [XQueue, setXQueue] = useState<[number, number][]>([])
  const [OQueue, setOQueue] = useState<[number, number][]>([])

  function getEmptyCells(currentBoard: TXOCellValue[][]) {
    const cells: [number, number][] = []

    currentBoard.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        if (cell === '') {
          cells.push([rowIndex, colIndex])
        }
      })
    })

    return cells
  }

  function addRandomCell(player: TPlayerSymbol) {
    const emptyCells = getEmptyCells(board)

    if (emptyCells.length === 0) {
      return
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length)

    const [row, col] = emptyCells[randomIndex]

    let oldCell: [number, number] | null = null

    if (type === 'ultimate') {
      const queue = player === 'X' ? XQueue : OQueue

      if (queue.length >= 3) {
        oldCell = queue[0]
        if (player === 'X') {
          setCellToRemove(OQueue[0])
        } else if (player === 'O') {
          setCellToRemove(XQueue[0])
        }
      }

      if (player === 'X') {
        setXQueue((prev) => [...(prev.length >= 3 ? prev.slice(1) : prev), [row, col]])
      } else {
        setOQueue((prev) => [...(prev.length >= 3 ? prev.slice(1) : prev), [row, col]])
      }
    }

    setBoard((prevBoard) =>
      prevBoard.map((rowData, rowIndex) =>
        rowData.map((cell, colIndex) => {
          if (oldCell && oldCell[0] === rowIndex && oldCell[1] === colIndex) {
            return ''
          }

          if (rowIndex === row && colIndex === col) {
            return player
          }

          return cell
        }),
      ),
    )
  }

  function isFullBoard() {
    for (const row of board) {
      if (row.every((cell) => cell !== '')) {
        continue
      }
      return false
    }
    return true
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (getEmptyCells(board).length === 0) {
        return
      }

      addRandomCell(turn)

      setTurn((prev) => (prev === 'X' ? 'O' : 'X'))
    }, 1500)

    const timer2 = setTimeout(() => {
      if (isFullBoard()) {
        setBoard([
          ['', '', ''],
          ['', '', ''],
          ['', '', ''],
        ])
      }
    }, 2000)

    return () => {
      clearTimeout(timer)
      clearTimeout(timer2)
    }
  }, [turn, board])

  return <XOGrid gridState={board} handleCellClick={() => null} cellToRemove={cellToRemove} />
}
