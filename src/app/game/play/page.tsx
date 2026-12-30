'use client'

import XOGameBoard from '@/components/modules/XOGame/XOGameBoard/XOGameBoard'
import useGameSettingsContext from '@/hooks/useGameSettingsContext'

export default function Page() {
  const { gameState } = useGameSettingsContext()

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <p className="text-blue-400">
          {gameState?.currentGame === 'XO Classic' ? 'Classic' : 'Ultimate'} mode
        </p>
        <p className="text-gray-400 italic">
          {gameState?.currentGame === 'XO Classic'
            ? 'Make your move. Get 3 in a row to claim victory!'
            : 'Every move counts. Keep only 3 marks and outplay your opponent!'}
        </p>
      </div>
      <XOGameBoard />
    </div>
  )
}
