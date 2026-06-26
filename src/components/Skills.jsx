import { useState } from 'react'
import BorderGlow from './BorderGlow'
import Ferrofluid from './Ferrofluid'
import AnimatedContent from './AnimatedContent'

const Skills = () => {
  const [hoverIndex, setHoverIndex] = useState(null)

  const skills = [
    {
      title: 'AI视频剪辑',
      description: '熟练运用AI工具进行视频剪辑，提升制作效率与质量',
      color: '#6366f1',
      color2: '#8b5cf6',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      ),
    },
    {
      title: '真人转漫',
      description: '精通AI真人转漫技术，实现高质量风格转换',
      color: '#a855f7',
      color2: '#ec4899',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343" />
          <path d="M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      title: '漫画解说',
      description: '专业的漫画解说文案创作与视频制作能力',
      color: '#ec4899',
      color2: '#f43f5e',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      title: '短视频创作',
      description: '熟悉各大短视频平台规则，打造爆款内容',
      color: '#10b981',
      color2: '#14b8a6',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      ),
    },
    {
      title: 'AE特效',
      description: '高级After Effects特效制作，提升视频质感',
      color: '#f59e0b',
      color2: '#f97316',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 10v6M4.22 4.22l4.24 4.24m7.07 7.07l4.24 4.24M1 12h6m10 0h6M4.22 19.78l4.24-4.24m7.07-7.07l4.24-4.24" />
        </svg>
      ),
    },
    {
      title: 'Premiere Pro',
      description: '专业Premiere剪辑技能，高效完成后期制作',
      color: '#f97316',
      color2: '#ef4444',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="14" rx="2" />
          <path d="M8 21l4-4 4 4" />
        </svg>
      ),
    },
    {
      title: '项目管理',
      description: '高效的项目管理能力，确保按时高质量交付',
      color: '#3b82f6',
      color2: '#06b6d4',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.357-1.857M7 20v-2c0-.656.126-1.283.357-1.857m0 0a5.002 5.002 0 019.286 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: '内容策划',
      description: '从选题到成片，全流程内容策划与执行',
      color: '#8b5cf6',
      color2: '#6366f1',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="skills"
      style={{
        background: '#0a0a0f',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden',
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
      <div className="container mx-auto px-6" style={{ position: 'relative', zIndex: 1 }}>
        <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" initialOpacity={0} scale={1} threshold={0.2}>
          <h2 className="section-title">个人优势</h2>
        </AnimatedContent>

        <AnimatedContent distance={60} direction="vertical" duration={1} ease="power3.out" initialOpacity={0} scale={0.95} threshold={0.2} delay={0.2}>
          <div
            className="skills-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5rem',
              marginTop: '3rem',
            }}
          >
            {skills.map((skill, index) => (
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
                style={{
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: hoverIndex === index ? 'translateY(-8px)' : 'translateY(0)',
                }}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
              <div style={{ padding: '2rem' }}>
                {/* 图标容器 */}
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '1rem',
                    background: `linear-gradient(135deg, ${skill.color}, ${skill.color2})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                    color: 'white',
                    transition: 'all 0.4s ease',
                    transform:
                      hoverIndex === index ? 'scale(1.1) rotate(-5deg)' : 'scale(1)',
                    boxShadow:
                      hoverIndex === index
                        ? `0 10px 30px ${skill.color}50`
                        : 'none',
                  }}
                >
                  {skill.icon}
                </div>

                {/* 标题 */}
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: hoverIndex === index ? skill.color : 'white',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {skill.title}
                </h3>

                {/* 描述 */}
                <p
                  style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.7,
                  }}
                >
                  {skill.description}
                </p>
              </div>
            </BorderGlow>
          ))}
        </div>
        </AnimatedContent>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

export default Skills