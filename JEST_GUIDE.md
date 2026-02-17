# Jest学習ガイド

このプロジェクトは、JestとReact Testing Libraryを使ったテストの学習用プロジェクトです。

## 🚀 クイックスタート

```bash
# テストを実行
npm test

# ウォッチモードでテスト実行（ファイル変更時に自動再実行）
npm run test:watch

# カバレッジレポート付きでテスト実行
npm run test:coverage
```

## 📁 プロジェクト構成

```
├── jest.config.ts          # Jest設定ファイル
├── jest.setup.ts           # テスト前のセットアップ
├── lib/
│   └── utils.ts            # ユーティリティ関数
├── components/
│   ├── Counter.tsx         # カウンターコンポーネント
│   ├── Button.tsx          # 汎用ボタンコンポーネント
│   └── UserCard.tsx        # ユーザーカードコンポーネント
└── __tests__/
    ├── lib/
    │   └── utils.test.ts   # ユーティリティ関数のテスト
    └── components/
        ├── Counter.test.tsx
        ├── Button.test.tsx
        └── UserCard.test.tsx
```

## 📚 学習内容

### 1. 基本的なマッチャー

```typescript
// 値の比較
expect(value).toBe(expected)        // 厳密な等価（===）
expect(value).toEqual(expected)     // 深い比較（オブジェクトの中身まで）

// 真偽値
expect(value).toBeTruthy()
expect(value).toBeFalsy()
expect(value).toBeNull()
expect(value).toBeUndefined()
expect(value).toBeDefined()

// 数値の比較
expect(value).toBeGreaterThan(n)
expect(value).toBeLessThan(n)
expect(value).toBeCloseTo(0.3)      // 浮動小数点の比較

// 文字列・配列
expect(string).toMatch(/regex/)
expect(array).toContain(item)
expect(array).toHaveLength(3)

// オブジェクト
expect(obj).toHaveProperty('name')
expect(obj).toHaveProperty('name', 'John')
```

### 2. 関数のテスト

```typescript
describe('add関数', () => {
  it('2つの数を足し算する', () => {
    expect(add(2, 3)).toBe(5)
  })

  it('エラーをスローする', () => {
    expect(() => divide(10, 0)).toThrow('エラーメッセージ')
  })
})
```

### 3. 非同期テスト

```typescript
it('Promiseを返す', async () => {
  const result = await asyncFunction()
  expect(result).toBe('expected')
})

it('指定時間後に解決される', async () => {
  const start = Date.now()
  await delay(100)
  expect(Date.now() - start).toBeGreaterThanOrEqual(90)
})
```

### 4. Reactコンポーネントのテスト

```typescript
import { render, screen, fireEvent } from '@testing-library/react'

describe('Counter', () => {
  it('初期値が表示される', () => {
    render(<Counter />)
    expect(screen.getByTestId('counter-value')).toHaveTextContent('0')
  })

  it('ボタンクリックでカウントが増える', () => {
    render(<Counter />)
    fireEvent.click(screen.getByTestId('increment-button'))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('1')
  })
})
```

### 5. モック関数

```typescript
// モック関数の作成
const mockFn = jest.fn()

// 呼び出しの検証
expect(mockFn).toHaveBeenCalled()
expect(mockFn).toHaveBeenCalledTimes(2)
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2')

// 戻り値の設定
mockFn.mockReturnValue('value')
mockFn.mockResolvedValue('async value')  // Promise用
```

### 6. Testing Libraryのクエリ

```typescript
// 要素を取得
screen.getByText('テキスト')       // テキストで検索
screen.getByTestId('test-id')     // data-testidで検索
screen.getByRole('button')        // ロールで検索
screen.getByAltText('alt text')   // alt属性で検索

// 複数要素
screen.getAllByRole('button')     // すべてのbutton要素

// 要素がないことを確認
screen.queryByText('テキスト')    // 見つからない場合はnull

// 非同期で要素を待つ
await screen.findByText('読み込み完了')
```

### 7. スナップショットテスト

```typescript
it('スナップショット', () => {
  const { container } = render(<Component />)
  expect(container).toMatchSnapshot()
})
```

## 🔧 設定ファイルの説明

### jest.config.ts

```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig: Config = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',  // @/ エイリアス
  },
  testMatch: [
    '**/__tests__/**/*.test.ts',
    '**/__tests__/**/*.test.tsx',
  ],
}

export default createJestConfig(customJestConfig)
```

### jest.setup.ts

```typescript
import '@testing-library/jest-dom'  // カスタムマッチャーを追加

// toBeInTheDocument() などが使えるようになる
```

## 💡 ベストプラクティス

1. **describe/itでテストを整理する**
   ```typescript
   describe('機能名', () => {
     describe('サブ機能', () => {
       it('具体的なテストケース', () => {})
     })
   })
   ```

2. **テスト名は日本語でOK**
   ```typescript
   it('ユーザー名が正しく表示される', () => {})
   ```

3. **AAAパターン（Arrange-Act-Assert）**
   ```typescript
   it('テスト', () => {
     // Arrange: 準備
     const value = 5
     
     // Act: 実行
     const result = add(value, 3)
     
     // Assert: 検証
     expect(result).toBe(8)
   })
   ```

4. **data-testidを活用**
   ```tsx
   <button data-testid="submit-button">送信</button>
   ```
   ```typescript
   screen.getByTestId('submit-button')
   ```

5. **テストファクトリー関数を使う**
   ```typescript
   function createTestUser(overrides = {}): User {
     return {
       id: 1,
       name: 'テストユーザー',
       ...overrides
     }
   }
   ```

## 📖 参考リンク

- [Jest公式ドキュメント](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Library Cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet)
- [Next.js with Jest](https://nextjs.org/docs/app/building-your-application/testing/jest)

## 🎯 次のステップ

1. `__tests__/lib/utils.test.ts` - 基本的な関数テストを学ぶ
2. `__tests__/components/Counter.test.tsx` - 状態管理のテストを学ぶ
3. `__tests__/components/Button.test.tsx` - Propsのテストを学ぶ
4. `__tests__/components/UserCard.test.tsx` - 複雑なコンポーネントのテストを学ぶ