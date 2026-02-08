import { useTheme } from '../contexts/ThemeContext'
import AboutModern from './modern/About'
import AboutProfessional from './professional/About'

export default function About() {
  const { mode } = useTheme()
  return mode === 'professional' ? <AboutProfessional /> : <AboutModern />
}
