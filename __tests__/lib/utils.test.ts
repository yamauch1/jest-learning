/**
 * ユーティリティ関数のテスト
 * Jestの基本的な使い方を学ぶためのサンプル
 */

import {
  add,
  subtract,
  multiply,
  divide,
  formatCurrency,
  validateEmail,
  validatePassword,
  findMax,
  findMin,
  reverseString,
  isPalindrome,
  shuffleArray,
  delay,
  calculateDiscount,
} from '@/lib/utils'

describe('基本的な計算関数', () => {
  describe('add', () => {
    it('2つの正の数を正しく足し算する', () => {
      expect(add(2, 3)).toBe(5)
    })

    it('負の数を正しく処理する', () => {
      expect(add(-1, -1)).toBe(-2)
      expect(add(-5, 3)).toBe(-2)
    })

    it('0を正しく処理する', () => {
      expect(add(0, 5)).toBe(5)
      expect(add(5, 0)).toBe(5)
    })
  })

  describe('subtract', () => {
    it('2つの数を正しく引き算する', () => {
      expect(subtract(10, 3)).toBe(7)
    })

    it('結果が負になる場合を正しく処理する', () => {
      expect(subtract(3, 10)).toBe(-7)
    })
  })

  describe('multiply', () => {
    it('2つの数を正しく掛け算する', () => {
      expect(multiply(3, 4)).toBe(12)
    })

    it('0を掛けた場合を正しく処理する', () => {
      expect(multiply(5, 0)).toBe(0)
    })
  })

  describe('divide', () => {
    it('2つの数を正しく割り算する', () => {
      expect(divide(10, 2)).toBe(5)
    })

    it('小数の結果を正しく処理する', () => {
      expect(divide(7, 2)).toBe(3.5)
    })

    it('ゼロで割ろうとした場合にエラーをスローする', () => {
      expect(() => divide(10, 0)).toThrow('ゼロで割ることはできません')
    })

    it('toThrowのマッチャーは関数を渡す必要がある', () => {
      // ❌ 間違い: expect(divide(10, 0)).toThrow()
      // ✅ 正しい: expect(() => divide(10, 0)).toThrow()
      expect(() => divide(5, 0)).toThrow()
    })
  })
})

describe('フォーマット関数', () => {
  describe('formatCurrency', () => {
    it('正の金額を正しくフォーマットする', () => {
      const result = formatCurrency(1000)
      // 環境によって¥記号が全角または半角になるため、正規表現でチェック
      expect(result).toMatch(/[￥¥]1,000/)
    })

    it('大きな金額を正しくフォーマットする', () => {
      const result = formatCurrency(1000000)
      expect(result).toMatch(/[￥¥]1,000,000/)
    })

    it('0を正しくフォーマットする', () => {
      expect(formatCurrency(0)).toMatch(/[￥¥]0/)
    })

    it('小数を含む金額を処理する', () => {
      // 日本円は小数点以下を表示しない
      expect(formatCurrency(100.5)).toMatch(/[￥¥]101/)
    })
  })
})

describe('バリデーション関数', () => {
  describe('validateEmail', () => {
    it('有効なメールアドレスに対してtrueを返す', () => {
      expect(validateEmail('test@example.com')).toBe(true)
      expect(validateEmail('user.name@domain.co.jp')).toBe(true)
    })

    it('無効なメールアドレスに対してfalseを返す', () => {
      expect(validateEmail('invalid-email')).toBe(false)
      expect(validateEmail('test@')).toBe(false)
      expect(validateEmail('@example.com')).toBe(false)
      expect(validateEmail('test@example')).toBe(false)
    })

    it('空文字に対してfalseを返す', () => {
      expect(validateEmail('')).toBe(false)
      expect(validateEmail('   ')).toBe(false)
    })

    it('スペースを含むメールアドレスは無効', () => {
      expect(validateEmail('test @example.com')).toBe(false)
    })
  })

  describe('validatePassword', () => {
    it('強力なパスワードは有効', () => {
      const result = validatePassword('Password123')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('短すぎるパスワードはエラー', () => {
      const result = validatePassword('Pass1')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('パスワードは8文字以上である必要があります')
    })

    it('大文字を含まないパスワードはエラー', () => {
      const result = validatePassword('password123')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('大文字を含める必要があります')
    })

    it('小文字を含まないパスワードはエラー', () => {
      const result = validatePassword('PASSWORD123')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('小文字を含める必要があります')
    })

    it('数字を含まないパスワードはエラー', () => {
      const result = validatePassword('PasswordPassword')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('数字を含める必要があります')
    })

    it('複数のエラーがある場合、すべて報告される', () => {
      const result = validatePassword('pass')
      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(3)
    })
  })
})

describe('配列操作関数', () => {
  describe('findMax', () => {
    it('配列の最大値を見つける', () => {
      expect(findMax([1, 5, 3, 9, 2])).toBe(9)
    })

    it('1つの要素の配列を処理する', () => {
      expect(findMax([42])).toBe(42)
    })

    it('負の数を含む配列を処理する', () => {
      expect(findMax([-5, -1, -10])).toBe(-1)
    })

    it('空の配列の場合はnullを返す', () => {
      expect(findMax([])).toBeNull()
    })
  })

  describe('findMin', () => {
    it('配列の最小値を見つける', () => {
      expect(findMin([1, 5, 3, 9, 2])).toBe(1)
    })

    it('空の配列の場合はnullを返す', () => {
      expect(findMin([])).toBeNull()
    })
  })

  describe('shuffleArray', () => {
    it('配列の要素数は変わらない', () => {
      const original = [1, 2, 3, 4, 5]
      const shuffled = shuffleArray(original)
      expect(shuffled).toHaveLength(original.length)
    })

    it('元の配列は変更されない（非破壊的）', () => {
      const original = [1, 2, 3]
      const originalCopy = [...original]
      shuffleArray(original)
      expect(original).toEqual(originalCopy)
    })

    it('すべての要素が含まれる', () => {
      const original = [1, 2, 3, 4, 5]
      const shuffled = shuffleArray(original)
      expect(shuffled.sort()).toEqual(original.sort())
    })
  })
})

describe('文字列操作関数', () => {
  describe('reverseString', () => {
    it('文字列を逆順にする', () => {
      expect(reverseString('hello')).toBe('olleh')
    })

    it('空文字を処理する', () => {
      expect(reverseString('')).toBe('')
    })

    it('1文字を処理する', () => {
      expect(reverseString('a')).toBe('a')
    })

    it('日本語文字列を処理する', () => {
      expect(reverseString('こんにちは')).toBe('はちにんこ')
    })
  })

  describe('isPalindrome', () => {
    it('回文を正しく判定する', () => {
      expect(isPalindrome('level')).toBe(true)
      expect(isPalindrome('racecar')).toBe(true)
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true)
    })

    it('回文でない文字列を正しく判定する', () => {
      expect(isPalindrome('hello')).toBe(false)
      expect(isPalindrome('world')).toBe(false)
    })

    it('大文字小文字を区別しない', () => {
      expect(isPalindrome('RaceCar')).toBe(true)
    })

    it('空文字は回文', () => {
      expect(isPalindrome('')).toBe(true)
    })
  })
})

describe('非同期関数', () => {
  describe('delay', () => {
    it('指定した時間後に解決される', async () => {
      const start = Date.now()
      await delay(100)
      const end = Date.now()
      expect(end - start).toBeGreaterThanOrEqual(90) // 若干の誤差を許容
    })

    it('Promiseを返す', () => {
      const result = delay(0)
      expect(result).toBeInstanceOf(Promise)
    })
  })
})

describe('割引計算関数', () => {
  describe('calculateDiscount', () => {
    it('正しい割引率を計算する', () => {
      expect(calculateDiscount(1000, 20)).toBe(800)
      expect(calculateDiscount(500, 50)).toBe(250)
    })

    it('0%割引は元の価格と同じ', () => {
      expect(calculateDiscount(1000, 0)).toBe(1000)
    })

    it('100%割引は0', () => {
      expect(calculateDiscount(1000, 100)).toBe(0)
    })

    it('無効な割引率でエラーをスローする', () => {
      expect(() => calculateDiscount(1000, -10)).toThrow(
        '割引率は0から100の間で指定してください'
      )
      expect(() => calculateDiscount(1000, 150)).toThrow(
        '割引率は0から100の間で指定してください'
      )
    })
  })
})

// ============================================
// Jestのマッチャー例（学習用）
// ============================================
describe('Jestマッチャーの例', () => {
  it('toEqual は深い比較を行う', () => {
    const obj1 = { a: 1, b: { c: 2 } }
    const obj2 = { a: 1, b: { c: 2 } }
    expect(obj1).toEqual(obj2)
  })

  it('toBe は参照比較（プリミティブには使える）', () => {
    const a = 1
    const b = 1
    expect(a).toBe(b)
  })

  it('toBeTruthy / toBeFalsy', () => {
    expect(1).toBeTruthy()
    expect(0).toBeFalsy()
    expect('').toBeFalsy()
    expect('hello').toBeTruthy()
  })

  it('toContain で配列の要素をチェック', () => {
    const array = [1, 2, 3, 'apple']
    expect(array).toContain('apple')
    expect(array).toContain(2)
  })

  it('toMatch で正規表現マッチング', () => {
    const text = 'Hello, World!'
    expect(text).toMatch(/Hello/)
    expect(text).toMatch(/world/i) // 大文字小文字を無視
  })

  it('toHaveLength で長さをチェック', () => {
    expect('hello').toHaveLength(5)
    expect([1, 2, 3]).toHaveLength(3)
  })

  it('toHaveProperty でオブジェクトのプロパティをチェック', () => {
    const user = { name: 'John', age: 30 }
    expect(user).toHaveProperty('name')
    expect(user).toHaveProperty('name', 'John')
    expect(user).toHaveProperty('age', 30)
  })

  it('toBeGreaterThan / toBeLessThan', () => {
    expect(10).toBeGreaterThan(5)
    expect(5).toBeLessThan(10)
  })

  it('toBeCloseTo で浮動小数点の比較', () => {
    // expect(0.1 + 0.2).toBe(0.3) // ❌ 失敗する！
    expect(0.1 + 0.2).toBeCloseTo(0.3) // ✅ 成功
  })

  it('toBeDefined / toBeUndefined / toBeNull', () => {
    let definedVar = 'value'
    let undefinedVar: string | undefined
    let nullVar: string | null = null

    expect(definedVar).toBeDefined()
    expect(undefinedVar).toBeUndefined()
    expect(nullVar).toBeNull()
  })
})