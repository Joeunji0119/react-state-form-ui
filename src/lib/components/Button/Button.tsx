import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef } from 'react'

export type ButtonProps = ComponentPropsWithoutRef<'button'>

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { type = 'button', ...rest },
  ref,
) {
  return <button {...rest} ref={ref} type={type} />
})
