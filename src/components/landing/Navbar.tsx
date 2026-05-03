import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { Menu, X, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: '首页', href: '/#hero' },
  { label: '功能', href: '/#modules' },
  { label: '演示', href: '/#demo' },
  { label: '充值', href: '/#/pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled ? 'glass-nav-solid' : 'glass-nav'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#FFB800] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#0D0D12]" />
          </div>
          <span className="text-lg font-bold text-bone font-display tracking-tight">
            AI店铺诊断
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-cloud hover:text-bone transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-cloud hover:text-bone transition-colors px-4 py-2"
          >
            登录
          </Link>
          <Link to="/register" className="btn-primary py-2 px-5 text-sm">
            免费体验
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-cloud hover:text-bone"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav-solid border-t border-white/[0.04]"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm font-medium text-cloud hover:text-bone py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/[0.06] flex flex-col gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-cloud hover:text-bone py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  className="btn-primary py-2.5 text-sm text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  免费体验
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
