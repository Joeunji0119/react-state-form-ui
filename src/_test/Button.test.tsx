import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { Button } from '../lib'

describe('Button', () => {
  it('자식 노드를 렌더링한다', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('type 기본값이 "button"이어서 의도치 않은 submit을 방지한다', () => {
    render(<Button>x</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('type을 덮어쓸 수 있다', () => {
    render(<Button type="submit">submit</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })

  it('ref를 전달한다', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref}>x</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })

  it('onClick이 호출된다', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>x</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('disabled일 때 onClick이 호출되지 않는다', async () => {
    const handleClick = vi.fn()
    render(
      <Button onClick={handleClick} disabled>
        x
      </Button>,
    )
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('네이티브 prop을 그대로 통과시킨다', () => {
    render(
      <Button data-testid="b" aria-label="hello">
        x
      </Button>,
    )
    const btn = screen.getByTestId('b')
    expect(btn).toHaveAttribute('aria-label', 'hello')
  })
})
