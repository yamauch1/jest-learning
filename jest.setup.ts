// テスト実行前に読み込まれるセットアップファイル
import '@testing-library/jest-dom'

// グローバルなモックの設定などもここに記述できます

// window.matchMediaのモック（コンポーネントで使用する場合）
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // 非推奨
    removeListener: jest.fn(), // 非推奨
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})