import { useEffect, useState, useRef, useMemo } from 'react'
import TextType from './TextType'

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const videoRef = useRef(null)

  // 缓存粒子数据，避免每次渲染重新生成
  const particles = useMemo(() => {
    return [...Array(30)].map((_, i) => ({
      width: Math.random() * 2 + 0.5,
      height: Math.random() * 2 + 0.5,
      left: Math.random() * 100,
      top: Math.random() * 100,
      animationDuration: 5 + Math.random() * 8,
      animationDelay: Math.random() * 5,
      opacity: 0.2 + Math.random() * 0.4,
    }))
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener('loadeddata', () => {
        setIsVideoLoaded(true)
      })
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-start justify-center overflow-hidden"
      style={{ minHeight: '100vh', background: '#080c18' }}
    >
      {/* 深空渐变背景 */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #080c18 0%, #0a0f1f 40%, #060a14 100%)',
          }}
        />
        
        {/* 微弱流动粒子效果 */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: p.width + 'px',
                height: p.height + 'px',
                background: 'rgba(100, 130, 180, 0.3)',
                boxShadow: '0 0 4px rgba(100, 150, 200, 0.2)',
                left: p.left + '%',
                top: p.top + '%',
                animation: `float-particle ${p.animationDuration}s ease-in-out infinite`,
                animationDelay: p.animationDelay + 's',
                opacity: p.opacity,
              }}
            />
          ))}
        </div>

        {/* 中心发光 */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
          style={{
            background: 'radial-gradient(circle, rgba(50, 80, 130, 0.08) 0%, transparent 60%)',
          }}
        />

        {/* 视频背景（自动播放） */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: isVideoLoaded ? 0.08 : 0,
            filter: 'blur(2px)',
            transition: 'opacity 1s ease-in-out',
          }}
        >
          <source src="./酷炫打斗.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 1700px居中版心 */}
      <div
        className="relative z-10 w-full h-full flex flex-col justify-center py-8"
        style={{ maxWidth: '1700px', paddingLeft: '48px', paddingRight: '48px' }}
      >
        {/* 左侧主内容区 */}
        <div
          className="flex-1 flex flex-col justify-center"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1.2s ease-out 0.3s',
            maxWidth: '65%',
          }}
        >
          {/* 主标题 - 用AI创造视觉盛宴 */}
          <h1
            className="font-black leading-none mb-8"
            style={{
              fontSize: 'clamp(3rem, 25vw, 10rem)',
              letterSpacing: '-0.08em',
              color: 'rgba(255, 255, 255, 0.95)',
              textShadow: '0 0 60px rgba(100, 150, 220, 0.15), 0 0 120px rgba(100, 150, 220, 0.08)',
              lineHeight: 1,
            }}
          >
            <TextType
              text="用AI创造视觉盛宴"
              typingSpeed={100}
              pauseDuration={3000}
              deletingSpeed={50}
              loop={true}
              showCursor={true}
              cursorCharacter="|"
              cursorBlinkDuration={0.7}
              initialDelay={800}
            />
          </h1>

          {/* 副标题 */}
          <p
            className="font-extralight tracking-wide max-w-md mb-10"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.35rem)',
              lineHeight: 2,
              color: '#b8c2d8',
              letterSpacing: '0.02em',
            }}
          >
            AI真人/漫剧剪辑师
          </p>

          {/* 查看作品按钮 */}
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-10 py-4 rounded-full"
            style={{
              background: 'rgba(50, 80, 130, 0.15)',
              border: '1px solid rgba(100, 150, 220, 0.25)',
              boxShadow: '0 0 30px rgba(100, 150, 220, 0.1), inset 0 0 20px rgba(100, 150, 220, 0.05)',
              color: 'rgba(180, 200, 230, 0.95)',
              textDecoration: 'none',
              fontSize: '1rem',
              fontWeight: 300,
              letterSpacing: '0.08em',
              transition: 'all 0.4s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 40px rgba(100, 150, 220, 0.2), inset 0 0 30px rgba(100, 150, 220, 0.1)'
              e.currentTarget.style.borderColor = 'rgba(100, 150, 220, 0.4)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 30px rgba(100, 150, 220, 0.1), inset 0 0 20px rgba(100, 150, 220, 0.05)'
              e.currentTarget.style.borderColor = 'rgba(100, 150, 220, 0.25)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <span>查看作品</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(180, 200, 230, 0.9)"
              strokeWidth="1.5"
              className="ml-3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* 右下角 - 移除 */}
        <div className="flex justify-end">
        </div>
      </div>

      {/* 动画样式 */}
      <style>{`
        @keyframes float-particle {
          0%, 100% { 
            transform: translateY(0) translateX(0); 
            opacity: 0.2; 
          }
          25% { 
            transform: translateY(-30px) translateX(15px); 
            opacity: 0.5; 
          }
          50% { 
            transform: translateY(-20px) translateX(-10px); 
            opacity: 0.3; 
          }
          75% { 
            transform: translateY(-40px) translateX(20px); 
            opacity: 0.4; 
          }
        }
      `}</style>
    </section>
  )
}

export default Hero
