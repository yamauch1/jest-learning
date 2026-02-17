'use client'

import { useState } from 'react'

/**
 * カウンターコンポーネント
 * 状態管理とイベントハンドリングのテスト学習用
 */
export default function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => setCount((prev) => prev - 1)
  const reset = () => setCount(0)

  return (
    <div className="flex flex-col items-center gap-4 p-6 rounded-lg border border-gray-200">
      <h2 className="text-xl font-bold" data-testid="counter-title">
        Counter
      </h2>
      <p className="text-4xl font-mono" data-testid="counter-value">
        {count}
      </p>
      <div className="flex gap-2">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          data-testid="decrement-button"
        >
          -
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          data-testid="reset-button"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          data-testid="increment-button"
        >
          +
        </button>
      </div>
      {count < 0 && (
        <p className="text-yellow-600" data-testid="negative-warning">
          カウントがマイナスです
        </p>
      )}
      {count >= 10 && (
        <p className="text-blue-600" data-testid="high-count-message">
          10以上です！
        </p>
      )}
    </div>
  )
}