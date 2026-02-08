import { useTheme } from '../contexts/ThemeContext'
import HomeModern from './modern/Home'
import HomeProfessional from './professional/Home'

export default function Home() {
  const { mode } = useTheme()
  return mode === 'professional' ? <HomeProfessional /> : <HomeModern /> 
}
