'use client'

/**
 * ユーザーカードコンポーネント
 * データ表示、条件付きレンダリング、インタラクションのテスト学習用
 */

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user' | 'guest'
  isActive: boolean
  joinDate: string
}

interface UserCardProps {
  user: User
  onEdit?: (userId: number) => void
  onDelete?: (userId: number) => void
  showActions?: boolean
}

export default function UserCard({
  user,
  onEdit,
  onDelete,
  showActions = true,
}: UserCardProps) {
  const roleColors = {
    admin: 'bg-purple-100 text-purple-800',
    user: 'bg-blue-100 text-blue-800',
    guest: 'bg-gray-100 text-gray-800',
  }

  const roleLabels = {
    admin: '管理者',
    user: 'ユーザー',
    guest: 'ゲスト',
  }

  return (
    <div
      className="p-4 border border-gray-200 rounded-lg shadow-sm"
      data-testid="user-card"
    >
      <div className="flex items-start gap-4">
        {/* アバター */}
        <div
          className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold"
          data-testid="user-avatar"
        >
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </div>

        {/* ユーザー情報 */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg" data-testid="user-name">
              {user.name}
            </h3>
            <span
              className={`px-2 py-0.5 rounded text-xs ${roleColors[user.role]}`}
              data-testid="user-role"
            >
              {roleLabels[user.role]}
            </span>
            {user.isActive ? (
              <span
                className="w-2 h-2 rounded-full bg-green-500"
                data-testid="active-indicator"
                title="オンライン"
              />
            ) : null}
          </div>

          <p className="text-gray-600 text-sm" data-testid="user-email">
            {user.email}
          </p>

          <p className="text-gray-400 text-xs mt-1" data-testid="user-join-date">
            参加日: {new Date(user.joinDate).toLocaleDateString('ja-JP')}
          </p>
        </div>

        {/* ステータスバッジ */}
        <div className="flex flex-col items-end gap-2">
          <span
            className={`px-2 py-1 rounded text-xs ${
              user.isActive
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-600'
            }`}
            data-testid="status-badge"
          >
            {user.isActive ? 'アクティブ' : '非アクティブ'}
          </span>
        </div>
      </div>

      {/* アクションボタン */}
      {showActions && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100" data-testid="user-actions">
          <button
            onClick={() => onEdit?.(user.id)}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
            data-testid="edit-button"
          >
            編集
          </button>
          <button
            onClick={() => onDelete?.(user.id)}
            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
            data-testid="delete-button"
          >
            削除
          </button>
        </div>
      )}
    </div>
  )
}