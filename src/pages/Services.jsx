import { useTheme } from '../contexts/ThemeContext'
import ServicesModern from './modern/Services'
import ServicesProfessional from './professional/Services'

export default function Services() {
  const { mode } = useTheme()
  return mode === 'professional' ? <ServicesProfessional /> : <ServicesModern />
}
