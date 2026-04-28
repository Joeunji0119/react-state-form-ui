import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { Checkbox } from '../lib'

describe('Checkbox', () => {
  it('checked 상태를 렌더링한다', () => {
    render(<Checkbox checked onCheckedChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('클릭 시 onCheckedChange가 새 boolean으로 호출된다', async () => {
    const handle = vi.fn()
    function Wrapper() {
      const [v, setV] = useState(false)
      return (
        <Checkbox
          checked={v}
          onCheckedChange={(next) => {
            handle(next)
            setV(next)
          }}
        />
      )
    }
    render(<Wrapper />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(handle).toHaveBeenCalledWith(true)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(handle).toHaveBeenCalledWith(false)
  })

  it('onChange가 이벤트와 함께 호출된다', async () => {
    const onChange = vi.fn()
    function Wrapper() {
      const [v, setV] = useState(false)
      return <Checkbox checked={v} onCheckedChange={setV} onChange={onChange} />
    }
    render(<Wrapper />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onChange).toHaveBeenCalled()
  })

  it('indeterminate를 DOM 속성에 반영한다', () => {
    const { rerender } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} indeterminate />,
    )
    const cb = screen.getByRole('checkbox') as HTMLInputElement
    expect(cb.indeterminate).toBe(true)

    rerender(<Checkbox checked={false} onCheckedChange={() => {}} indeterminate={false} />)
    expect(cb.indeterminate).toBe(false)
  })

  it('disabled이면 토글이 막힌다', async () => {
    const handle = vi.fn()
    render(<Checkbox checked={false} onCheckedChange={handle} disabled />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(handle).not.toHaveBeenCalled()
    expect(screen.getByRole('checkbox')).toBeDisabled()
  })

  it('label이 없으면 <label> 래퍼 없이 input만 렌더링한다', () => {
    const { container } = render(<Checkbox checked={false} onCheckedChange={() => {}} />)
    expect(container.querySelector('label')).toBeNull()
  })

  it('label prop이 주어지면 <label>로 감싼다', () => {
    const { container } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} label="Agree" />,
    )
    const label = container.querySelector('label')
    expect(label).not.toBeNull()
    expect(label).toHaveTextContent('Agree')
  })

  it('label 문자열을 <span>으로 감싸지 않는다', () => {
    const { container } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} label="Agree" />,
    )
    expect(container.querySelector('label > span')).toBeNull()
  })

  it('labelPosition="end"는 DOM 순서상 label을 input 뒤에 둔다', () => {
    const { container } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} label="L" labelPosition="end" />,
    )
    const label = container.querySelector('label')!
    const children = Array.from(label.childNodes)
    const inputIdx = children.findIndex((n) => n instanceof HTMLInputElement)
    const textIdx = children.findIndex((n) => n.textContent === 'L')
    expect(inputIdx).toBeLessThan(textIdx)
  })

  it('labelPosition="start"는 label을 input 앞에 둔다', () => {
    const { container } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} label="L" labelPosition="start" />,
    )
    const label = container.querySelector('label')!
    const children = Array.from(label.childNodes)
    const inputIdx = children.findIndex((n) => n instanceof HTMLInputElement)
    const textIdx = children.findIndex((n) => n.textContent === 'L')
    expect(textIdx).toBeLessThan(inputIdx)
  })

  it('gap을 label 스타일에 적용한다', () => {
    const { container } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} label="L" gap={12} />,
    )
    const label = container.querySelector('label')!
    expect(label.style.gap).toBe('12px')
  })

  it('disabled이면 label에 aria-disabled가 붙는다', () => {
    const { container } = render(
      <Checkbox checked={false} onCheckedChange={() => {}} label="L" disabled />,
    )
    expect(container.querySelector('label')).toHaveAttribute('aria-disabled', 'true')
  })

  it('labelProps 머지: className 적용, 사용자 style이 기본값을 덮어쓴다', () => {
    const { container } = render(
      <Checkbox
        checked={false}
        onCheckedChange={() => {}}
        label="L"
        gap={4}
        labelProps={{ className: 'my-label', style: { display: 'block', color: 'red' } }}
      />,
    )
    const label = container.querySelector('label')!
    expect(label).toHaveClass('my-label')
    expect(label.style.display).toBe('block')
    expect(label.style.color).toBe('red')
    expect(label.style.gap).toBe('4px')
  })

  it('ref는 input으로 전달된다 (label이 아님)', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Checkbox ref={ref} checked={false} onCheckedChange={() => {}} label="L" />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })

  it('block 요소 label은 <span> 래퍼 없이 직접 자식으로 렌더링된다', () => {
    const { container } = render(
      <Checkbox
        checked={false}
        onCheckedChange={() => {}}
        label={<div data-testid="lbl">block</div>}
      />,
    )
    const label = container.querySelector('label')!
    const div = screen.getByTestId('lbl')
    expect(div.parentElement).toBe(label)
  })

  it('invalid이면 input에 aria-invalid가 설정된다', () => {
    render(<Checkbox checked={false} onCheckedChange={() => {}} invalid />)
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true')
  })
})
