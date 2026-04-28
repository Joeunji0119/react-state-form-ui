import { forwardRef, useLayoutEffect, useRef } from 'react'
import type { ChangeEvent, ComponentPropsWithoutRef, ReactNode } from 'react'
import { composeRefs } from '../../utils/composeRefs'

export type CheckboxProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'checked' | 'onChange'
> & {
  checked: boolean
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  onCheckedChange?: (checked: boolean) => void
  indeterminate?: boolean
  invalid?: boolean
  disabled?: boolean
  label?: ReactNode
  labelPosition?: 'start' | 'end'
  gap?: number | string
  labelProps?: Omit<ComponentPropsWithoutRef<'label'>, 'children'>
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    checked,
    onChange,
    onCheckedChange,
    indeterminate = false,
    invalid,
    disabled,
    label,
    labelPosition = 'end',
    gap,
    labelProps,
    ...rest
  },
  ref,
) {
  const innerRef = useRef<HTMLInputElement | null>(null)

  useLayoutEffect(() => {
    if (innerRef.current) {
      innerRef.current.indeterminate = indeterminate
    }
  }, [indeterminate, checked])

  const input = (
    <input
      {...rest}
      ref={composeRefs(innerRef, ref)}
      type="checkbox"
      checked={checked}
      disabled={disabled}
      aria-invalid={invalid ?? rest['aria-invalid']}
      onChange={(event) => {
        onCheckedChange?.(event.target.checked)
        onChange?.(event)
      }}
    />
  )

  if (label === undefined) return input

  return (
    <label
      {...labelProps}
      style={{ display: 'inline-flex', alignItems: 'center', gap, ...labelProps?.style }}
      aria-disabled={disabled || undefined}
    >
      {labelPosition === 'start' && label}
      {input}
      {labelPosition === 'end' && label}
    </label>
  )
})
