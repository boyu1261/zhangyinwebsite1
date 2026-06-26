import { useState } from 'react'
import BorderGlow from './BorderGlow'
import Ferrofluid from './Ferrofluid'
import AnimatedContent from './AnimatedContent'

const Contact = () => {
  const [hoveredCard, setHoveredCard] = useState(null)

  const contactInfo = [
    {
      label: '邮箱',
      value: '1938694010@qq.com',
      href: 'mailto:1938694010@qq.com',
      color: '#6366f1',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: '电话',
      value: '18613241261',
      href: 'tel:18613241261',
      color: '#a855f7',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      label: '地址',
      value: '浙江省杭州市',
      href: null,
      color: '#ec4899',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <circle cx="12" cy="11" r="3" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#0a0a0f',
        padding: '100px 0',
      }}
    >
      <Ferrofluid
        colors={["#4a7ac8","#8bbf3d","#f64d6a"]}
        speed={0.5}
        scale={1}
        turbulence={1}
        fluidity={0.1}
        rimWidth={0.2}
        sharpness={3}
        shimmer={1}
        glow={2}
        flowDirection="down"
        opacity={0.6}
        mouseInteraction={true}
        mouseStrength={1}
        mouseRadius={0.3}
      />
      {/* 主内容 */}
      <AnimatedContent distance={100} direction="vertical" duration={1} ease="power3.out" initialOpacity={0} scale={0.95} threshold={0.1}>
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '900px',
            width: '100%',
            padding: '0 1.5rem',
            textAlign: 'center',
          }}
        >
          {/* 状态徽章 */}
          <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2} delay={0.1}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                background: 'rgba(34, 255, 136, 0.1)',
                border: '1px solid rgba(34, 255, 136, 0.3)',
                marginBottom: '2rem',
                backdropFilter: 'blur(10px)',
              }}
            >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--color-accent)',
              boxShadow: '0 0 10px var(--color-accent)',
              animation: 'pulse-contact 2s ease-in-out infinite',
            }}
          />
          <span
            style={{
              color: 'var(--color-accent)',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            期待合作
          </span>
          </div>
          </AnimatedContent>

        {/* 标题 */}
        <AnimatedContent distance={60} direction="vertical" duration={0.9} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2} delay={0.2}>
          <h2
          style={{
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontWeight: 700,
            marginBottom: '1rem',
            lineHeight: 1.2,
          }}
        >
          <span style={{ color: 'white' }}>让我们一起</span>
          <span
            style={{
              display: 'block',
              backgroundImage:
                'linear-gradient(135deg, var(--color-accent), var(--color-cyan))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginTop: '0.5rem',
            }}
          >
            创造精彩
          </span>
        </h2>
        </AnimatedContent>

        {/* 描述 */}
        <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2} delay={0.3}>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              maxWidth: '600px',
              margin: '0 auto 3rem',
              lineHeight: 1.8,
            }}
          >
          如果您有视频制作需求，欢迎随时联系我。
          <br />
          我将为您提供专业的AI视频剪辑服务，共同打造优质内容。
        </p>
        </AnimatedContent>

        {/* 联系方式卡片 */}
        <AnimatedContent distance={80} direction="vertical" duration={1} ease="power3.out" initialOpacity={0} scale={0.95} threshold={0.2} delay={0.4}>
          <div
            className="contact-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            {contactInfo.map((info, index) => {
            const CardElement = info.href ? 'a' : 'div'
            return (
              <BorderGlow
                key={index}
                edgeSensitivity={25}
                glowColor="140 80 75"
                backgroundColor="#1a1a24"
                borderRadius={16}
                glowRadius={35}
                glowIntensity={1.2}
                coneSpread={22}
                colors={['#22ff88', '#38bdf8', '#c084fc']}
              >
                <CardElement
                  href={info.href || undefined}
                  style={{
                    padding: '2rem 1.5rem',
                    textDecoration: 'none',
                    cursor: info.href ? 'pointer' : 'default',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'block',
                  }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* 图标 */}
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '1rem',
                      background: 'linear-gradient(135deg, rgba(34, 255, 136, 0.2), rgba(34, 255, 136, 0.1))',
                      border: '1px solid rgba(34, 255, 136, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1rem',
                      color: 'var(--color-accent)',
                      transition: 'all 0.4s ease',
                      transform:
                        hoveredCard === index ? 'scale(1.1)' : 'scale(1)',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {info.icon}
                  </div>

                  <div
                    style={{
                      color: 'var(--color-text-muted)',
                      fontSize: '0.875rem',
                      marginBottom: '0.5rem',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {info.label}
                  </div>
                  <div
                    style={{
                      color: 'white',
                      fontWeight: 500,
                      fontSize: '1rem',
                      wordBreak: 'break-all',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {info.value}
                  </div>
                </CardElement>
              </BorderGlow>
            )
          })}
        </div>
        </AnimatedContent>

        {/* 底部版权 */}
        <AnimatedContent distance={40} direction="vertical" duration={0.6} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2} delay={0.5}>
          <div
            style={{
              marginTop: '4rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--color-border)',
              color: 'var(--color-text-muted)',
              fontSize: '0.875rem',
            }}
          >
            © 2026 张印 - AI真人/漫剧剪辑师. All rights reserved.
        </div>
        </AnimatedContent>
      </div>
      </AnimatedContent>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
        @keyframes pulse-contact {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
      `}</style>
    </section>
  )
}

export default Contact