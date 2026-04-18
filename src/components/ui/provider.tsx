"use client"

import { ChakraProvider } from "@chakra-ui/react"
import {
  ColorModeProvider,
} from "./color-mode"

export function Provider({ value, children }: { value?: any, children: React.ReactNode }) {
  return (
    <ChakraProvider value={value}>
      <ColorModeProvider>
        {children}
      </ColorModeProvider>
    </ChakraProvider>
  )
}
