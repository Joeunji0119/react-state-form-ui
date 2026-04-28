import { useId, useMemo } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import { RadioGroupContext } from './context'
import type { RadioGroupContextValue } from './context'

export type RadioGroupProps = {
  name?: string
  value: string
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  children?: ReactNode
}

export function RadioGroup({ name, value, onChange, disabled, children }: RadioGroupProps) {
  const generatedName = useId()
  const groupName = name ?? generatedName

  const ctx = useMemo<RadioGroupContextValue>(
    () => ({
      name: groupName,
      value,
      disabled,
      onChange: (event) => {
        onChange?.(event.target.value, event)
      },
    }),
    [groupName, value, disabled, onChange],
  )

  return (
    <RadioGroupContext.Provider value={ctx}>
      <div role="radiogroup" aria-disabled={disabled || undefined}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  )
}
