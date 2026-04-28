import { createContext } from 'react'
import type { ChangeEvent } from 'react'

export type RadioGroupContextValue = {
  name: string
  value: string | undefined
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)
