import { forwardRef } from 'react'
import type { ChangeEvent, ComponentPropsWithoutRef } from 'react'

export type InputProps = Omit<ComponentPropsWithoutRef<'input'>, 'value' | 'onChange'> & {
  value: string
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  onValueChange?: (value: string) => void
  invalid?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { value, onChange, onValueChange, invalid, type = 'text', ...rest },
  ref,
) {
  return (
    <input
      {...rest}
      ref={ref}
      type={type}
      value={value}
      aria-invalid={invalid ?? rest['aria-invalid']}
      onChange={(event) => {
        onValueChange?.(event.target.value)
        onChange?.(event)
      }}
    />
  )
})
