/**
 * UserCardコンポーネントのテスト
 * データ表示、条件付きレンダリング、インタラクションのテスト学習用
 */

import { render, screen, fireEvent } from '@testing-library/react'
import UserCard, { type User } from '@/components/UserCard'

// テスト用のユーザーデータ
const mockUser: User = {
  id: 1,
  name: '山田太郎',
  email: 'yamada@example.com',
  role: 'user',
  isActive: true,
  joinDate: '2024-01-15',
}

const mockAdminUser: User = {
  id: 2,
  name: '管理者',
  email: 'admin@example.com',
  role: 'admin',
  isActive: true,
  joinDate: '2023-06-01',
}

const mockInactiveUser: User = {
  id: 3,
  name: '非アクティブユーザー',
  email: 'inactive@example.com',
  role: 'guest',
  isActive: false,
  joinDate: '2024-02-01',
}

describe('UserCard', () => {
  // ============================================
  // 基本的なレンダリングテスト
  // ============================================

  describe('初期レンダリング', () => {
    it('ユーザー名が表示される', () => {
      render(<UserCard user={mockUser} />)
      expect(screen.getByTestId('user-name')).toHaveTextContent('山田太郎')
    })

    it('メールアドレスが表示される', () => {
      render(<UserCard user={mockUser} />)
      expect(screen.getByTestId('user-email')).toHaveTextContent('yamada@example.com')
    })

    it('参加日が表示される', () => {
      render(<UserCard user={mockUser} />)
      expect(screen.getByTestId('user-join-date')).toBeInTheDocument()
    })

    it('デフォルトでアクションボタンが表示される', () => {
      render(<UserCard user={mockUser} />)
      expect(screen.getByTestId('user-actions')).toBeInTheDocument()
    })
  })

  // ============================================
  // アバターのテスト
  // ============================================

  describe('アバター', () => {
    it('アバター画像がない場合、名前の頭文字が表示される', () => {
      render(<UserCard user={mockUser} />)
      const avatar = screen.getByTestId('user-avatar')
      expect(avatar).toHaveTextContent('山') // 山田太郎の頭文字
    })

    it('英語名の頭文字は大文字になる', () => {
      const englishUser: User = { ...mockUser, name: 'john doe' }
      render(<UserCard user={englishUser} />)
      const avatar = screen.getByTestId('user-avatar')
      expect(avatar).toHaveTextContent('J') // 大文字に変換
    })

    it('アバター画像がある場合、imgタグが表示される', () => {
      const userWithAvatar: User = {
        ...mockUser,
        avatar: 'https://example.com/avatar.jpg',
      }
      render(<UserCard user={userWithAvatar} />)
      const img = screen.getByAltText('山田太郎')
      expect(img).toBeInTheDocument()
      expect(img).toHaveAttribute('src', 'https://example.com/avatar.jpg')
    })
  })

  // ============================================
  // ロール表示のテスト
  // ============================================

  describe('ロール表示', () => {
    it('admin ロールが正しく表示される', () => {
      render(<UserCard user={mockAdminUser} />)
      const roleBadge = screen.getByTestId('user-role')
      expect(roleBadge).toHaveTextContent('管理者')
      expect(roleBadge).toHaveClass('bg-purple-100', 'text-purple-800')
    })

    it('user ロールが正しく表示される', () => {
      render(<UserCard user={mockUser} />)
      const roleBadge = screen.getByTestId('user-role')
      expect(roleBadge).toHaveTextContent('ユーザー')
      expect(roleBadge).toHaveClass('bg-blue-100', 'text-blue-800')
    })

    it('guest ロールが正しく表示される', () => {
      render(<UserCard user={mockInactiveUser} />)
      const roleBadge = screen.getByTestId('user-role')
      expect(roleBadge).toHaveTextContent('ゲスト')
      expect(roleBadge).toHaveClass('bg-gray-100', 'text-gray-800')
    })
  })

  // ============================================
  // ステータス表示のテスト
  // ============================================

  describe('ステータス表示', () => {
    it('アクティブユーザーにはオンラインインジケーターが表示される', () => {
      render(<UserCard user={mockUser} />)
      expect(screen.getByTestId('active-indicator')).toBeInTheDocument()
    })

    it('非アクティブユーザーにはオンラインインジケーターがない', () => {
      render(<UserCard user={mockInactiveUser} />)
      expect(screen.queryByTestId('active-indicator')).not.toBeInTheDocument()
    })

    it('アクティブユーザーのステータスバッジが「アクティブ」', () => {
      render(<UserCard user={mockUser} />)
      const statusBadge = screen.getByTestId('status-badge')
      expect(statusBadge).toHaveTextContent('アクティブ')
      expect(statusBadge).toHaveClass('bg-green-100', 'text-green-800')
    })

    it('非アクティブユーザーのステータスバッジが「非アクティブ」', () => {
      render(<UserCard user={mockInactiveUser} />)
      const statusBadge = screen.getByTestId('status-badge')
      expect(statusBadge).toHaveTextContent('非アクティブ')
      expect(statusBadge).toHaveClass('bg-gray-100', 'text-gray-600')
    })
  })

  // ============================================
  // アクションボタンのテスト
  // ============================================

  describe('アクションボタン', () => {
    it('showActions=true の場合、アクションボタンが表示される', () => {
      render(<UserCard user={mockUser} showActions={true} />)
      expect(screen.getByTestId('edit-button')).toBeInTheDocument()
      expect(screen.getByTestId('delete-button')).toBeInTheDocument()
    })

    it('showActions=false の場合、アクションボタンが非表示', () => {
      render(<UserCard user={mockUser} showActions={false} />)
      expect(screen.queryByTestId('user-actions')).not.toBeInTheDocument()
      expect(screen.queryByTestId('edit-button')).not.toBeInTheDocument()
      expect(screen.queryByTestId('delete-button')).not.toBeInTheDocument()
    })

    it('編集ボタンクリックでonEditが呼ばれる', () => {
      const handleEdit = jest.fn()
      render(<UserCard user={mockUser} onEdit={handleEdit} />)

      fireEvent.click(screen.getByTestId('edit-button'))

      expect(handleEdit).toHaveBeenCalledTimes(1)
      expect(handleEdit).toHaveBeenCalledWith(1) // userId
    })

    it('削除ボタンクリックでonDeleteが呼ばれる', () => {
      const handleDelete = jest.fn()
      render(<UserCard user={mockUser} onDelete={handleDelete} />)

      fireEvent.click(screen.getByTestId('delete-button'))

      expect(handleDelete).toHaveBeenCalledTimes(1)
      expect(handleDelete).toHaveBeenCalledWith(1) // userId
    })

    it('コールバックが未定義でもエラーにならない', () => {
      render(<UserCard user={mockUser} />)

      // onEdit, onDelete が undefined でもクリックでエラーにならない
      expect(() => {
        fireEvent.click(screen.getByTestId('edit-button'))
        fireEvent.click(screen.getByTestId('delete-button'))
      }).not.toThrow()
    })
  })

  // ============================================
  // スナップショットテスト
  // ============================================

  describe('スナップショット', () => {
    it('アクティブユーザーのスナップショット', () => {
      const { container } = render(<UserCard user={mockUser} />)
      expect(container).toMatchSnapshot()
    })

    it('管理者ユーザーのスナップショット', () => {
      const { container } = render(<UserCard user={mockAdminUser} />)
      expect(container).toMatchSnapshot()
    })

    it('非アクティブユーザーのスナップショット', () => {
      const { container } = render(<UserCard user={mockInactiveUser} />)
      expect(container).toMatchSnapshot()
    })
  })
})

// ============================================
// テストデータのファクトリー例（学習用）
// ============================================

/**
 * テストデータを作成するファクトリー関数
 * テストごとに一貫したデータを簡単に作成できる
 */
function createTestUser(overrides: Partial<User> = {}): User {
  return {
    id: 1,
    name: 'テストユーザー',
    email: 'test@example.com',
    role: 'user',
    isActive: true,
    joinDate: '2024-01-01',
    ...overrides, // 上書きしたいプロパティ
  }
}

describe('ファクトリー関数の使用例', () => {
  it('デフォルト値でユーザーを作成', () => {
    const user = createTestUser()
    render(<UserCard user={user} />)

    expect(screen.getByTestId('user-name')).toHaveTextContent('テストユーザー')
  })

  it('特定のプロパティを上書き', () => {
    const adminUser = createTestUser({
      name: 'カスタム管理者',
      role: 'admin',
    })
    render(<UserCard user={adminUser} />)

    expect(screen.getByTestId('user-name')).toHaveTextContent('カスタム管理者')
    expect(screen.getByTestId('user-role')).toHaveTextContent('管理者')
  })

  it('複数のテストケースで同じベースデータを使用', () => {
    const testCases = [
      { role: 'admin' as const, expected: '管理者' },
      { role: 'user' as const, expected: 'ユーザー' },
      { role: 'guest' as const, expected: 'ゲスト' },
    ]

    // 各テストケースを個別のitブロックで実行
    testCases.forEach(({ role, expected }) => {
      const user = createTestUser({ role })
      const { container } = render(<UserCard user={user} />)
      // container内から検索することで、複数要素の問題を回避
      const roleElement = container.querySelector('[data-testid="user-role"]')
      expect(roleElement).toHaveTextContent(expected)
    })
  })
})