/**
 * Counterコンポーネントのテスト
 * Reactコンポーネントのテスト方法を学ぶためのサンプル
 */

import { render, screen, fireEvent } from '@testing-library/react'
import Counter from '@/components/Counter'

describe('Counter', () => {
  // ============================================
  // 基本的なレンダリングテスト
  // ============================================

  describe('初期レンダリング', () => {
    it('タイトルが表示される', () => {
      render(<Counter />)
      expect(screen.getByTestId('counter-title')).toHaveTextContent('Counter')
    })

    it('初期値が0である', () => {
      render(<Counter />)
      expect(screen.getByTestId('counter-value')).toHaveTextContent('0')
    })

    it('すべてのボタンが表示される', () => {
      render(<Counter />)
      expect(screen.getByTestId('increment-button')).toBeInTheDocument()
      expect(screen.getByTestId('decrement-button')).toBeInTheDocument()
      expect(screen.getByTestId('reset-button')).toBeInTheDocument()
    })

    it('初期状態では警告メッセージが表示されない', () => {
      render(<Counter />)
      expect(screen.queryByTestId('negative-warning')).not.toBeInTheDocument()
      expect(screen.queryByTestId('high-count-message')).not.toBeInTheDocument()
    })
  })

  // ============================================
  // インタラクションテスト
  // ============================================

  describe('インクリメント機能', () => {
    it('+ボタンをクリックするとカウントが増える', () => {
      render(<Counter />)
      const incrementButton = screen.getByTestId('increment-button')

      fireEvent.click(incrementButton)
      expect(screen.getByTestId('counter-value')).toHaveTextContent('1')

      fireEvent.click(incrementButton)
      expect(screen.getByTestId('counter-value')).toHaveTextContent('2')
    })

    it('+ボタンを10回クリックすると「10以上です」メッセージが表示される', () => {
      render(<Counter />)
      const incrementButton = screen.getByTestId('increment-button')

      for (let i = 0; i < 10; i++) {
        fireEvent.click(incrementButton)
      }

      expect(screen.getByTestId('counter-value')).toHaveTextContent('10')
      expect(screen.getByTestId('high-count-message')).toBeInTheDocument()
      expect(screen.getByTestId('high-count-message')).toHaveTextContent('10以上です！')
    })
  })

  describe('デクリメント機能', () => {
    it('-ボタンをクリックするとカウントが減る', () => {
      render(<Counter />)
      const decrementButton = screen.getByTestId('decrement-button')

      fireEvent.click(decrementButton)
      expect(screen.getByTestId('counter-value')).toHaveTextContent('-1')
    })

    it('-ボタンをクリックしてマイナスになると警告が表示される', () => {
      render(<Counter />)
      const decrementButton = screen.getByTestId('decrement-button')

      fireEvent.click(decrementButton)

      expect(screen.getByTestId('negative-warning')).toBeInTheDocument()
      expect(screen.getByTestId('negative-warning')).toHaveTextContent('カウントがマイナスです')
    })
  })

  describe('リセット機能', () => {
    it('Resetボタンをクリックすると0に戻る', () => {
      render(<Counter />)
      const incrementButton = screen.getByTestId('increment-button')
      const resetButton = screen.getByTestId('reset-button')

      // まずカウントを増やす
      fireEvent.click(incrementButton)
      fireEvent.click(incrementButton)
      expect(screen.getByTestId('counter-value')).toHaveTextContent('2')

      // リセット
      fireEvent.click(resetButton)
      expect(screen.getByTestId('counter-value')).toHaveTextContent('0')
    })

    it('リセット後、警告メッセージが消える', () => {
      render(<Counter />)
      const decrementButton = screen.getByTestId('decrement-button')
      const resetButton = screen.getByTestId('reset-button')

      // マイナスにして警告を表示
      fireEvent.click(decrementButton)
      expect(screen.getByTestId('negative-warning')).toBeInTheDocument()

      // リセット
      fireEvent.click(resetButton)
      expect(screen.queryByTestId('negative-warning')).not.toBeInTheDocument()
    })
  })

  // ============================================
  // スナップショットテスト
  // ============================================

  describe('スナップショット', () => {
    it('初期状態のスナップショット', () => {
      const { container } = render(<Counter />)
      expect(container).toMatchSnapshot()
    })
  })
})

// ============================================
// Testing Libraryのクエリ例（学習用）
// ============================================
describe('Testing Libraryクエリの例', () => {
  it('getBy系 - 要素が見つからないとエラー', () => {
    render(<Counter />)
    // 要素が存在する場合はOK
    expect(screen.getByText('Counter')).toBeInTheDocument()
    expect(screen.getByTestId('counter-value')).toBeInTheDocument()

    // 要素が存在しない場合はエラーになる
    // screen.getByText('存在しないテキスト') // ❌ エラーをスロー
  })

  it('queryBy系 - 要素が見つからない場合はnull', () => {
    render(<Counter />)
    // 要素が存在しないことを確認する場合に便利
    expect(screen.queryByText('存在しないテキスト')).not.toBeInTheDocument()
    expect(screen.queryByTestId('negative-warning')).not.toBeInTheDocument()
  })

  it('findBy系 - 非同期で要素を待つ', async () => {
    render(<Counter />)
    // findByはPromiseを返す（非同期要素の出現を待つ）
    const counter = await screen.findByTestId('counter-value')
    expect(counter).toBeInTheDocument()
  })

  it('getAllBy系 - 複数の要素を取得', () => {
    render(<Counter />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(3)
  })

  it('正規表現でマッチング', () => {
    render(<Counter />)
    expect(screen.getByText(/counter/i)).toBeInTheDocument()
  })
})

// ============================================
// fireEvent vs userEvent（学習用メモ）
// ============================================
describe('イベント発火の方法', () => {
  it('fireClickを使用', () => {
    render(<Counter />)
    const button = screen.getByTestId('increment-button')

    // fireEvent は単純なイベント発火
    fireEvent.click(button)

    expect(screen.getByTestId('counter-value')).toHaveTextContent('1')
  })

  // userEventはよりリアルなユーザー操作をシミュレート
  // （クリック前のフォーカス、マウスイベントなども発火）
  // 使用する場合は @testing-library/user-event をインストール必要
  // it('userEventを使用', async () => {
  //   const user = userEvent.setup()
  //   render(<Counter />)
  //   const button = screen.getByTestId('increment-button')
  //   await user.click(button)
  //   expect(screen.getByTestId('counter-value')).toHaveTextContent('1')
  // })
})