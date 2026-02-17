'use client'

import Counter from '@/components/Counter'
import Button from '@/components/Button'
import UserCard, { type User } from '@/components/UserCard'
import { useState } from 'react'

// サンプルユーザーデータ
const sampleUsers: User[] = [
  {
    id: 1,
    name: '山田太郎',
    email: 'yamada@example.com',
    role: 'admin',
    isActive: true,
    joinDate: '2023-06-01',
  },
  {
    id: 2,
    name: '佐藤花子',
    email: 'sato@example.com',
    role: 'user',
    isActive: true,
    joinDate: '2024-01-15',
  },
  {
    id: 3,
    name: '鈴木一郎',
    email: 'suzuki@example.com',
    role: 'guest',
    isActive: false,
    joinDate: '2024-02-01',
  },
]

export default function Home() {
  const [loading, setLoading] = useState(false)

  const handleEdit = (userId: number) => {
    alert(`ユーザーID: ${userId} を編集します`)
  }

  const handleDelete = (userId: number) => {
    alert(`ユーザーID: ${userId} を削除します`)
  }

  const handleButtonClick = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ページタイトル */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Jest学習用コンポーネント
          </h1>
          <p className="text-lg text-gray-600">
            このページでコンポーネントの動作を確認できます
          </p>
        </header>

        {/* Counter セクション */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="text-blue-500">●</span> Counter コンポーネント
          </h2>
          <p className="text-gray-600 mb-4">
            useStateを使った状態管理の例。インクリメント、デクリメント、リセット機能があります。
          </p>
          <Counter />
        </section>

        {/* Button セクション */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="text-green-500">●</span> Button コンポーネント
          </h2>
          <p className="text-gray-600 mb-4">
            汎用的なボタンコンポーネント。variant、size、disabled、loadingなどのpropsがあります。
          </p>
          
          <div className="space-y-6">
            {/* Variants */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Variants</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Sizes</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="small">Small</Button>
                <Button size="medium">Medium</Button>
                <Button size="large">Large</Button>
              </div>
            </div>

            {/* States */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">States</h3>
              <div className="flex flex-wrap gap-3">
                <Button disabled>Disabled</Button>
                <Button loading>Loading</Button>
                <Button 
                  onClick={handleButtonClick}
                  loading={loading}
                >
                  {loading ? '処理中...' : 'クリックしてローディング'}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* UserCard セクション */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="text-purple-500">●</span> UserCard コンポーネント
          </h2>
          <p className="text-gray-600 mb-4">
            ユーザー情報を表示するカードコンポーネント。ロール、ステータス、アクションボタンがあります。
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sampleUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </section>

        {/* テスト実行方法 */}
        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            🧪 テストの実行方法
          </h2>
          <div className="space-y-3 text-gray-700">
            <div className="bg-gray-100 rounded p-3">
              <code className="text-sm">npm test</code>
              <span className="text-sm ml-2">- テストを実行</span>
            </div>
            <div className="bg-gray-100 rounded p-3">
              <code className="text-sm">npm run test:watch</code>
              <span className="text-sm ml-2">- ファイル変更時に自動でテスト再実行</span>
            </div>
            <div className="bg-gray-100 rounded p-3">
              <code className="text-sm">npm run test:coverage</code>
              <span className="text-sm ml-2">- カバレッジレポート付きでテスト実行</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            詳しくは <code className="bg-gray-100 px-1 rounded">JEST_GUIDE.md</code> をご覧ください。
          </p>
        </section>
      </div>
    </div>
  )
}