import { TXOCellValue } from '@/types/types'
import XOCell from './XOCell'

export default function XOGrid({
  gridState,
  handleCellClick,
  disabledCell = false,
  cellToRemove,
}: {
  gridState: TXOCellValue[][]
  handleCellClick: (rowIndex: number, colIndex: number) => void
  disabledCell?: boolean
  cellToRemove?: [number, number] | null
}) {
  return (
    <div className="w-[270px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] grid grid-cols-3 gap-1 mx-auto">
      {gridState.map((row, rowIndex) =>
        row.map((column, colIndex) => {
          let willExpired = false
          if (cellToRemove instanceof Array) {
            const [xcell, ycell] = cellToRemove
            willExpired = xcell === rowIndex && ycell === colIndex
          }
          return (
            <div
              onClick={() => {
                disabledCell ? undefined : handleCellClick(rowIndex, colIndex)
              }}
              key={`${rowIndex}-${colIndex}`}
            >
              <XOCell type={column} disabledCell={disabledCell} willExpired={willExpired} />
            </div>
          )
        }),
      )}
    </div>
  )
}
