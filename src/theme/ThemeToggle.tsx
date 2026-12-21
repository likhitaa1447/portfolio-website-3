import { motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from './useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'
  const targetTheme = isLight ? 'dark' : 'light'

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${targetTheme} mode`}
      aria-pressed={isLight}
      title={`Switch to ${targetTheme} mode`}
      onClick={toggleTheme}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <Moon className={!isLight ? 'is-selected' : ''} size={15} />
        <Sun className={isLight ? 'is-selected' : ''} size={15} />
        <motion.span
          className="theme-toggle-thumb"
          animate={{ x: isLight ? 34 : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        />
      </span>
      <span className="sr-only">Current theme: {theme}</span>
    </button>
  )
}
