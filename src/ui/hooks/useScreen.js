import { useState } from 'react'
import { SCREENS } from '../nav/screens.js'

export function useScreen(initial = SCREENS.GAME) {
  const [screen, setScreen] = useState(initial)
  return [screen, setScreen]
}
