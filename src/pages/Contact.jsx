import { useTheme } from '../contexts/ThemeContext'
import ContactModern from './modern/Contact'
import ContactProfessional from './professional/Contact'

export default function Contact() {
  const { mode } = useTheme()
  return mode === 'professional' ? <ContactProfessional /> : <ContactModern />
}
