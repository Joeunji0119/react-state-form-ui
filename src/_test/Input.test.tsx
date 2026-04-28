import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { Input } from '../lib'

describe('Input', () => {
  it('value를 렌더링한다', () => {
    render(<Input value="hello" onValueChange={() => {}} />)
    expect(screen.getByRole('textbox')).toHaveValue('hello')
  })

  it('type 기본값이 "text"이다', () => {
    render(<Input value="" onValueChange={() => {}} />)
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text')
  })

  it('type을 덮어쓸 수 있다', () => {
    render(<Input type="email" value="" onValueChange={() => {}} />)
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email')
  })

  it('onValueChange가 새 문자열로 호출된다', async () => {
    const handle = vi.fn()
    function Wrapper() {
      const [v, setV] = useState('')
      return (
        <Input
          value={v}
          onValueChange={(next) => {
            handle(next)
            setV(next)
          }}
        />
      )
    }
    render(<Wrapper />)
    await userEvent.type(screen.getByRole('textbox'), 'ab')
    expect(handle).toHaveBeenNthCalledWith(1, 'a')
    expect(handle).toHaveBeenNthCalledWith(2, 'ab')
  })

  it('onChange가 이벤트와 함께 호출된다', async () => {
    const handle = vi.fn()
    function Wrapper() {
      const [v, setV] = useState('')
      return <Input value={v} onValueChange={setV} onChange={handle} />
    }
    render(<Wrapper />)
    await userEvent.type(screen.getByRole('textbox'), 'x')
    expect(handle).toHaveBeenCalled()
    const event = handle.mock.calls[0]![0]
    expect(event.target).toBeInstanceOf(HTMLInputElement)
  })

  it('invalid={true}이면 aria-invalid가 설정된다', () => {
    render(<Input value="" onValueChange={() => {}} invalid />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('invalid={false}가 rest의 aria-invalid보다 우선한다', () => {
    render(
      <Input
        value=""
        onValueChange={() => {}}
        invalid={false}
        aria-invalid="grammar"
      />,
    )
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false')
  })

  it('invalid prop을 안 주면 rest의 aria-invalid 값이 사용된다', () => {
    render(<Input value="" onValueChange={() => {}} aria-invalid="spelling" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'spelling')
  })

  it('ref를 전달한다', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Input ref={ref} value="" onValueChange={() => {}} />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })
})
