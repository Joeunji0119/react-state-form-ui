import { forwardRef, useLayoutEffect, useRef } from 'react'
import type { ChangeEvent, ComponentPropsWithoutRef } from 'react'
import { composeRefs } from '../../utils/composeRefs'

export type TextAreaProps = Omit<ComponentPropsWithoutRef<'textarea'>, 'value' | 'onChange'> & {
  value: string
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void
  onValueChange?: (value: string) => void
  invalid?: boolean
  autoResize?: boolean
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { value, onChange, onValueChange, invalid, autoResize, ...rest },
  ref,
) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null)

  useLayoutEffect(() => {
    const node = innerRef.current
    if (!node) return
    if (!autoResize) {
      node.style.height = ''
      return
    }
    node.style.height = 'auto'
    node.style.height = `${node.scrollHeight}px`
  }, [autoResize, value])

  return (
    <textarea
      {...rest}
      ref={composeRefs(innerRef, ref)}
      value={value}
      aria-invalid={invalid ?? rest['aria-invalid']}
      onChange={(event) => {
        onValueChange?.(event.target.value)
        onChange?.(event)
      }}
    />
  )
})
