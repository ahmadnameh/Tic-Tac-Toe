import { TPlayerSymbol } from '@/types/types'
import { XOBoard } from './XOClass'

type TMove = [number, number]

export class XOInfinite extends XOBoard {
  private XQueue: TMove[] = []
  private OQueue: TMove[] = []

  override clone(): XOInfinite {
    const next = new XOInfinite()

    next.board = this.board.map((row) => [...row])
    next.currentPlayer = this.currentPlayer
    next.Winner = this.Winner

    next.XQueue = this.XQueue.map((move) => [...move])
    next.OQueue = this.OQueue.map((move) => [...move])

    return next
  }

  override reset() {
    super.reset()

    this.XQueue = []
    this.OQueue = []
  }

  override finishGame(): boolean {
    return false
  }

  override play(rowIndex: number, colIndex: number): XOInfinite {
    const next = this.clone()

    if (next.Winner || !next.currentPlayer) {
      return next
    }

    const player = next.currentPlayer

    const queue = player === 'X' ? next.XQueue : next.OQueue

    // If player already has 3 marks,
    // remove the oldest one first
    if (queue.length === 3) {
      const [oldRow, oldCol] = queue[0]

      next.board[oldRow][oldCol] = ''
    }

    if (
      rowIndex < 0 ||
      rowIndex > 2 ||
      colIndex < 0 ||
      colIndex > 2 ||
      next.board[rowIndex][colIndex] !== ''
    ) {
      return this.clone()
    }
    next.board[rowIndex][colIndex] = player

    if (queue.length === 3) {
      queue.shift()
    }
    queue.push([rowIndex, colIndex])

    next.checkWinner()

    if (!next.Winner) {
      next.swapGamer()
    }

    return next
  }

  getTheLastCell(): TMove | null {
    if (this.Winner) return null
    if (this.currentPlayer === 'X' && this.XQueue.length === 3) {
      return this.XQueue[0]
    } else if (this.currentPlayer === 'O' && this.OQueue.length === 3) {
      return this.OQueue[0]
    }
    return null
  }
}
