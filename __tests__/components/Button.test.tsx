/**
 * Buttonコンポーネントのテスト
 * Props、条件付きレンダリング、イベントハンドリングのテスト学習用
 */

import { render, screen, fireEvent } from '@testing-library/react'
import Button from '@/components/Button'

describe('Button', () => {
  // ============================================
  // 基本的なレンダリングテスト
  // ============================================

  describe('初期レンダリング', () => {
    it('childrenが正しく表示される', () => {
      render(<Button>クリック</Button>)
      expect(screen.getByTestId('button-text')).toHaveTextContent('クリック')
    })

    it('デフォルトのバリアントはprimary', () => {
      render(<Button>ボタン</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('bg-blue-500')
    })

    it('デフォルトのサイズはmedium', () => {
      render(<Button>ボタン</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('px-4', 'py-2')
    })
  })

  // ============================================
  // Propsのテスト
  // ============================================

  describe('variant prop', () => {
    it('primary variant が正しく適用される', () => {
      render(<Button variant="primary">Primary</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('bg-blue-500', 'text-white')
    })

    it('secondary variant が正しく適用される', () => {
      render(<Button variant="secondary">Secondary</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('bg-gray-200', 'text-gray-800')
    })

    it('danger variant が正しく適用される', () => {
      render(<Button variant="danger">Danger</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('bg-red-500', 'text-white')
    })
  })

  describe('size prop', () => {
    it('small size が正しく適用される', () => {
      render(<Button size="small">Small</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('px-3', 'py-1', 'text-sm')
    })

    it('medium size が正しく適用される', () => {
      render(<Button size="medium">Medium</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('px-4', 'py-2', 'text-base')
    })

    it('large size が正しく適用される', () => {
      render(<Button size="large">Large</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('px-6', 'py-3', 'text-lg')
    })
  })

  // ============================================
  // 条件付きレンダリングのテスト
  // ============================================

  describe('disabled prop', () => {
    it('disabled=true の場合、ボタンが無効化される', () => {
      render(<Button disabled>無効</Button>)
      const button = screen.getByTestId('button')
      expect(button).toBeDisabled()
      expect(button).toHaveClass('opacity-50', 'cursor-not-allowed')
    })

    it('disabled=false の場合、ボタンが有効', () => {
      render(<Button disabled={false}>有効</Button>)
      const button = screen.getByTestId('button')
      expect(button).not.toBeDisabled()
      expect(button).toHaveClass('cursor-pointer')
    })
  })

  describe('loading prop', () => {
    it('loading=true の場合、ローディングスピナーが表示される', () => {
      render(<Button loading>読み込み中</Button>)
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
    })

    it('loading=true の場合、ボタンが無効化される', () => {
      render(<Button loading>読み込み中</Button>)
      const button = screen.getByTestId('button')
      expect(button).toBeDisabled()
    })

    it('loading=false の場合、ローディングスピナーが表示されない', () => {
      render(<Button loading={false}>ボタン</Button>)
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument()
    })
  })

  // ============================================
  // イベントハンドリングのテスト
  // ============================================

  describe('onClick handler', () => {
    it('クリック時にonClickが呼ばれる', () => {
      const handleClick = jest.fn()
      render(<Button onClick={handleClick}>クリック</Button>)

      fireEvent.click(screen.getByTestId('button'))

      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('disabled状態ではonClickが呼ばれない', () => {
      const handleClick = jest.fn()
      render(
        <Button onClick={handleClick} disabled>
          無効
        </Button>
      )

      fireEvent.click(screen.getByTestId('button'))

      expect(handleClick).not.toHaveBeenCalled()
    })

    it('loading状態ではonClickが呼ばれない', () => {
      const handleClick = jest.fn()
      render(
        <Button onClick={handleClick} loading>
          読み込み中
        </Button>
      )

      fireEvent.click(screen.getByTestId('button'))

      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  // ============================================
  // カスタムclassNameのテスト
  // ============================================

  describe('className prop', () => {
    it('カスタムクラスが追加される', () => {
      render(<Button className="custom-class">ボタン</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveClass('custom-class')
      expect(button).toHaveClass('rounded') // ベースクラスも維持
    })
  })

  // ============================================
  // アクセシビリティのテスト
  // ============================================

  describe('アクセシビリティ', () => {
    it('aria-disabled が正しく設定される', () => {
      render(<Button disabled>無効</Button>)
      const button = screen.getByTestId('button')
      expect(button).toHaveAttribute('aria-disabled', 'true')
    })

    it('ボタンとしてのロールを持つ', () => {
      render(<Button>ボタン</Button>)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })
  })

  // ============================================
  // スナップショットテスト
  // ============================================

  describe('スナップショット', () => {
    it('デフォルト状態のスナップショット', () => {
      const { container } = render(<Button>ボタン</Button>)
      expect(container).toMatchSnapshot()
    })

    it('各variantのスナップショット', () => {
      const { container: primary } = render(<Button variant="primary">Primary</Button>)
      const { container: secondary } = render(<Button variant="secondary">Secondary</Button>)
      const { container: danger } = render(<Button variant="danger">Danger</Button>)

      expect(primary).toMatchSnapshot('primary variant')
      expect(secondary).toMatchSnapshot('secondary variant')
      expect(danger).toMatchSnapshot('danger variant')
    })

    it('loading状態のスナップショット', () => {
      const { container } = render(<Button loading>読み込み中</Button>)
      expect(container).toMatchSnapshot()
    })
  })
})

// ============================================
// モック関数の例（学習用）
// ============================================
describe('Jestモック関数の例', () => {
  it('jest.fn() の基本的な使い方', () => {
    const mockFn = jest.fn()

    // 関数を呼び出す
    mockFn()
    expect(mockFn).toHaveBeenCalled()
    expect(mockFn).toHaveBeenCalledTimes(1)

    // 再度呼び出す
    mockFn()
    expect(mockFn).toHaveBeenCalledTimes(2)
  })

  it('引数のチェック', () => {
    const mockFn = jest.fn()

    mockFn('hello', 'world')

    expect(mockFn).toHaveBeenCalledWith('hello', 'world')
    expect(mockFn).toHaveBeenLastCalledWith('hello', 'world')
  })

  it('戻り値の設定', () => {
    const mockFn = jest.fn()
    mockFn.mockReturnValue('mocked value')

    expect(mockFn()).toBe('mocked value')
  })

  it('mockImplementation で複雑な実装', () => {
    const mockFn = jest.fn((x: number) => x * 2)

    expect(mockFn(5)).toBe(10)
    expect(mockFn).toHaveBeenCalledWith(5)
  })

  it('mockResolvedValue でPromiseをモック', async () => {
    const mockFn = jest.fn().mockResolvedValue('async result')

    const result = await mockFn()
    expect(result).toBe('async result')
  })
})