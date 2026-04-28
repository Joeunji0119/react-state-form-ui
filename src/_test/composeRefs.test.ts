import { describe, expect, it, vi } from 'vitest'
import { composeRefs } from '../lib'

describe('composeRefs', () => {
  it('callback ref를 노드와 함께 호출한다', () => {
    const cb = vi.fn()
    const node = {} as HTMLElement
    composeRefs<HTMLElement>(cb)(node)
    expect(cb).toHaveBeenCalledWith(node)
  })

  it('object ref의 .current에 노드를 쓴다', () => {
    const obj = { current: null as HTMLElement | null }
    const node = {} as HTMLElement
    composeRefs<HTMLElement>(obj)(node)
    expect(obj.current).toBe(node)
  })

  it('callback, object, undefined, null이 섞인 ref를 모두 처리한다', () => {
    const cb = vi.fn()
    const obj = { current: null as HTMLElement | null }
    const node = {} as HTMLElement
    composeRefs<HTMLElement>(cb, obj, undefined, null as never)(node)
    expect(cb).toHaveBeenCalledWith(node)
    expect(obj.current).toBe(node)
  })

  it('null로 호출되면 ref를 초기화한다', () => {
    const cb = vi.fn()
    const obj = { current: {} as HTMLElement | null }
    composeRefs<HTMLElement>(cb, obj)(null)
    expect(cb).toHaveBeenCalledWith(null)
    expect(obj.current).toBeNull()
  })
})
