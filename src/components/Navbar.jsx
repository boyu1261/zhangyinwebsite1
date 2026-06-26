import { useState, useEffect, useCallback } from 'react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const debouncedHandleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 30)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(debouncedHandleScroll)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [debouncedHandleScroll])

  const navLinks = [
    { name: '首页', href: '#hero' },
    { name: '作品', href: '#projects' },
    { name: '关于我', href: '#about' },
  ]

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'all 0.5s ease',
          padding: isScrolled ? '0.75rem 0' : '1.25rem 0',
          background: isScrolled ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled ? '1px solid var(--color-border)' : 'none',
          boxShadow: isScrolled ? '0 4px 30px rgba(0, 0, 0, 0.3)' : 'none',
        }}
      >
        <div
          style={{
            maxWidth: '1700px',
            margin: '0 auto',
            padding: '0 1.5rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Logo */}
            <a
              href="#hero"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
              className="nav-logo"
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  color: '#0a0a0f',
                  background:
                    'linear-gradient(135deg, var(--color-accent), var(--color-accent-dark))',
                  boxShadow: '0 4px 15px var(--color-accent-glow)',
                  transition: 'transform 0.3s ease',
                }}
              >
                ZY
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="nav-desktop">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="nav-link"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="nav-desktop">
              <a
                href="#contact"
                className="btn btn-primary"
                style={{ fontSize: '0.875rem', padding: '0.6rem 1.5rem' }}
              >
                联系我
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              className="nav-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="菜单"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`nav-mobile ${isMobileMenuOpen ? 'open' : ''}`}
        >
          <div
            style={{
              maxWidth: '1700px',
              margin: '0 auto',
              padding: '1rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-mobile-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              联系我
            </a>
          </div>
        </div>
      </nav>

      {/* Back to Top Button */}
      <button
        className={`back-to-top ${isScrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="返回顶部"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>

      <style>{`
        .nav-desktop {
          display: none;
        }
        .nav-toggle {
          display: flex;
          background: transparent;
          border: 1px solid var(--color-border);
          color: white;
          padding: 0.5rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .nav-toggle:hover {
          background: var(--color-bg-card);
          border-color: var(--color-accent);
        }
        @media (min-width: 768px) {
          .nav-desktop {
            display: flex;
            align-items: center;
            gap: 2rem;
          }
          .nav-toggle {
            display: none;
          }
        }
        .nav-link {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          text-decoration: none;
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }
        .nav-link:hover {
          color: white;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--color-accent), var(--color-cyan));
          transition: width 0.3s ease;
          border-radius: 2px;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-logo:hover span:first-child {
          transform: rotate(12deg) scale(1.1);
        }
        .nav-mobile {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.4s ease;
          background: rgba(18, 18, 26, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-top: 1px solid transparent;
        }
        .nav-mobile.open {
          max-height: 500px;
          border-top: 1px solid var(--color-border);
        }
        .nav-mobile-link {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          text-decoration: none;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          transition: all 0.2s ease;
        }
        .nav-mobile-link:hover {
          color: white;
          background: var(--color-bg-card);
        }
      `}</style>
    </>
  )
}

export default Navbar
