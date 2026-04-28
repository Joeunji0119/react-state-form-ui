import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Radio, RadioGroup } from '../lib'

describe('Radio (단독 사용)', () => {
  it('그룹 밖에서는 checked/onChange를 직접 사용한다', async () => {
    const onChange = vi.fn()
    render(
      <Radio
        value="solo"
        name="solo-name"
        checked={false}
        onChange={onChange}
      />,
    )
    const radio = screen.getByRole('radio')
    expect(radio).toHaveAttribute('name', 'solo-name')
    expect(radio).not.toBeChecked()
    await userEvent.click(radio)
    expect(onChange).toHaveBeenCalled()
  })
})

describe('RadioGroup', () => {
  it('group value와 일치하는 radio가 선택된다', () => {
    render(
      <RadioGroup value="b" onChange={() => {}}>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
        <Radio value="c" label="C" />
      </RadioGroup>,
    )
    expect(screen.getByLabelText('A')).not.toBeChecked()
    expect(screen.getByLabelText('B')).toBeChecked()
    expect(screen.getByLabelText('C')).not.toBeChecked()
  })

  it('radio 클릭 시 onChange가 새 값과 이벤트로 호출된다', async () => {
    const onChange = vi.fn()
    function Wrapper() {
      const [v, setV] = useState('a')
      return (
        <RadioGroup
          value={v}
          onChange={(next, ev) => {
            onChange(next, ev)
            setV(next)
          }}
        >
          <Radio value="a" label="A" />
          <Radio value="b" label="B" />
        </RadioGroup>
      )
    }
    render(<Wrapper />)
    await userEvent.click(screen.getByLabelText('B'))
    expect(onChange).toHaveBeenCalled()
    const [val, ev] = onChange.mock.calls[0]!
    expect(val).toBe('b')
    expect(ev.target).toBeInstanceOf(HTMLInputElement)
    expect(screen.getByLabelText('B')).toBeChecked()
  })

  it('모든 radio가 자동 생성된 같은 name을 공유한다', () => {
    render(
      <RadioGroup value="a" onChange={() => {}}>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    )
    const radios = screen.getAllByRole('radio')
    const name = radios[0]!.getAttribute('name')
    expect(name).toBeTruthy()
    expect(radios[1]!.getAttribute('name')).toBe(name)
  })

  it('명시적으로 지정한 group name이 사용된다', () => {
    render(
      <RadioGroup name="plan" value="a" onChange={() => {}}>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    )
    for (const r of screen.getAllByRole('radio')) {
      expect(r).toHaveAttribute('name', 'plan')
    }
  })

  it('group disabled이면 모든 radio가 disabled된다', () => {
    render(
      <RadioGroup value="a" onChange={() => {}} disabled>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    )
    for (const r of screen.getAllByRole('radio')) {
      expect(r).toBeDisabled()
    }
  })

  it('개별 disabled가 group의 활성 상태를 덮어쓴다', () => {
    render(
      <RadioGroup value="a" onChange={() => {}}>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" disabled />
      </RadioGroup>,
    )
    expect(screen.getByLabelText('A')).not.toBeDisabled()
    expect(screen.getByLabelText('B')).toBeDisabled()
  })

  it('disabled radio 클릭 시 group onChange가 호출되지 않는다', async () => {
    const onChange = vi.fn()
    render(
      <RadioGroup value="a" onChange={onChange} disabled>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    )
    await userEvent.click(screen.getByLabelText('B'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('group 컨테이너는 role=radiogroup이며 disabled일 때 aria-disabled가 붙는다', () => {
    const { container } = render(
      <RadioGroup value="a" onChange={() => {}} disabled>
        <Radio value="a" label="A" />
      </RadioGroup>,
    )
    const group = container.querySelector('[role="radiogroup"]')!
    expect(group).toHaveAttribute('aria-disabled', 'true')
  })

  it('label이 있는 Radio는 gap이 적용된 <label>로 감싸지며 텍스트용 <span>이 없다', () => {
    const { container } = render(
      <RadioGroup value="a" onChange={() => {}}>
        <Radio value="a" label="A" gap={8} />
      </RadioGroup>,
    )
    const label = container.querySelector('label')!
    expect(label).not.toBeNull()
    expect(label.style.gap).toBe('8px')
    expect(label.querySelector('span')).toBeNull()
  })

  it('Radio의 labelProps가 머지된다', () => {
    const { container } = render(
      <RadioGroup value="a" onChange={() => {}}>
        <Radio
          value="a"
          label="A"
          labelProps={{ className: 'rl', style: { display: 'block' } }}
        />
      </RadioGroup>,
    )
    const label = container.querySelector('label')!
    expect(label).toHaveClass('rl')
    expect(label.style.display).toBe('block')
  })

  it('label이 없는 Radio는 input만 렌더링한다 (label 래퍼 없음)', () => {
    const { container } = render(
      <RadioGroup value="a" onChange={() => {}}>
        <Radio value="a" />
      </RadioGroup>,
    )
    expect(container.querySelector('label')).toBeNull()
  })
})
