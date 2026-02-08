import { useTheme } from '../contexts/ThemeContext'
import PortfolioModern from './modern/Portfolio'
import PortfolioProfessional from './professional/Portfolio'

export default function Portfolio() {
  const { mode } = useTheme()
  return mode === 'professional' ? <PortfolioProfessional /> : <PortfolioModern />
}
