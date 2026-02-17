/**
 * Jest学習用のユーティリティ関数
 * 基本的な関数のテスト方法を学ぶためのサンプル
 */

/**
 * 2つの数値を足し算する
 */
export function add(a: number, b: number): number {
  return a + b
}

/**
 * 2つの数値を引き算する
 */
export function subtract(a: number, b: number): number {
  return a - b
}

/**
 * 2つの数値を掛け算する
 */
export function multiply(a: number, b: number): number {
  return a * b
}

/**
 * 2つの数値を割り算する
 * ゼロで割ろうとした場合はエラーをスロー
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('ゼロで割ることはできません')
  }
  return a / b
}

/**
 * 金額を日本円形式でフォーマット
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
  }).format(amount)
}

/**
 * メールアドレスの形式を検証
 */
export function validateEmail(email: string): boolean {
  if (!email || email.trim() === '') {
    return false
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * パスワードの強度をチェック
 * - 最低8文字
 * - 大文字を含む
 * - 小文字を含む
 * - 数字を含む
 */
export function validatePassword(password: string): {
  isValid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('パスワードは8文字以上である必要があります')
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('大文字を含める必要があります')
  }

  if (!/[a-z]/.test(password)) {
    errors.push('小文字を含める必要があります')
  }

  if (!/[0-9]/.test(password)) {
    errors.push('数字を含める必要があります')
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * 配列から最大値を見つける
 */
export function findMax(numbers: number[]): number | null {
  if (numbers.length === 0) {
    return null
  }
  return Math.max(...numbers)
}

/**
 * 配列から最小値を見つける
 */
export function findMin(numbers: number[]): number | null {
  if (numbers.length === 0) {
    return null
  }
  return Math.min(...numbers)
}

/**
 * 文字列を逆順にする
 */
export function reverseString(str: string): string {
  return str.split('').reverse().join('')
}

/**
 * 文字列が回文かどうかを判定
 */
export function isPalindrome(str: string): boolean {
  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  return normalized === normalized.split('').reverse().join('')
}

/**
 * 配列をシャッフルする（Fisher-Yates アルゴリズム）
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * 指定したミリ秒だけ待機する（非同期処理のテスト用）
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 割引率を計算
 */
export function calculateDiscount(
  originalPrice: number,
  discountPercent: number
): number {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error('割引率は0から100の間で指定してください')
  }
  return originalPrice * (1 - discountPercent / 100)
}