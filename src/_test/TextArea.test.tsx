import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { TextArea } from '../lib'

describe('TextArea', () => {
  it('value를 렌더링한다', () => {
    render(<TextArea value="hello" onValueChange={() => {}} />)
    expect(screen.getByRole('textbox')).toHaveValue('hello')
  })

  it('타이핑 시 onValueChange와 onChange가 호출된다', async () => {
    const onValueChange = vi.fn()
    const onChange = vi.fn()
    function Wrapper() {
      const [v, setV] = useState('')
      return (
        <TextArea
          value={v}
          onValueChange={(next) => {
            onValueChange(next)
            setV(next)
          }}
          onChange={onChange}
        />
      )
    }
    render(<Wrapper />)
    await userEvent.type(screen.getByRole('textbox'), 'x')
    expect(onValueChange).toHaveBeenCalledWith('x')
    expect(onChange).toHaveBeenCalled()
  })

  it('autoResize가 인라인 height 스타일을 설정한다', () => {
    const { rerender } = render(
      <TextArea value="" onValueChange={() => {}} autoResize />,
    )
    const ta = screen.getByRole('textbox') as HTMLTextAreaElement
    Object.defineProperty(ta, 'scrollHeight', { configurable: true, value: 80 })
    rerender(<TextArea value="line\nline\nline" onValueChange={() => {}} autoResize />)
    expect(ta.style.height).toBe('80px')
  })

  it('autoResize=false면 인라인 height를 초기화한다', () => {
    const { rerender } = render(
      <TextArea value="" onValueChange={() => {}} autoResize />,
    )
    const ta = screen.getByRole('textbox') as HTMLTextAreaElement
    Object.defineProperty(ta, 'scrollHeight', { configurable: true, value: 50 })
    rerender(<TextArea value="x" onValueChange={() => {}} autoResize />)
    expect(ta.style.height).toBe('50px')

    rerender(<TextArea value="x" onValueChange={() => {}} />)
    expect(ta.style.height).toBe('')
  })

  it('invalid이면 aria-invalid가 설정된다', () => {
    render(<TextArea value="" onValueChange={() => {}} invalid />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('ref를 전달한다', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<TextArea ref={ref} value="" onValueChange={() => {}} />)
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement)
  })
})
