import { forwardRef, useContext } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { RadioGroupContext } from './context'

export type RadioProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'value'> & {
  value: string
  label?: ReactNode
  labelPosition?: 'start' | 'end'
  gap?: number | string
  labelProps?: Omit<ComponentPropsWithoutRef<'label'>, 'children'>
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, disabled, name, checked, onChange, label, labelPosition = 'end', gap, labelProps, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext)
  const effectiveDisabled = disabled ?? group?.disabled

  const input = group ? (
    <input
      {...rest}
      ref={ref}
      type="radio"
      name={group.name}
      value={value}
      checked={group.value === value}
      disabled={effectiveDisabled}
      onChange={(event) => {
        group.onChange(event)
        onChange?.(event)
      }}
    />
  ) : (
    <input
      {...rest}
      ref={ref}
      type="radio"
      name={name}
      value={value}
      checked={checked}
      disabled={effectiveDisabled}
      onChange={onChange}
    />
  )

  if (label === undefined) return input

  return (
    <label
      {...labelProps}
      style={{ display: 'inline-flex', alignItems: 'center', gap, ...labelProps?.style }}
      aria-disabled={effectiveDisabled || undefined}
    >
      {labelPosition === 'start' && label}
      {input}
      {labelPosition === 'end' && label}
    </label>
  )
})
