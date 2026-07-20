import { useEffect, useMemo, useState } from 'react'
import CircularGallery from './CircularGallery'
import Ferrofluid from './Ferrofluid'
import AnimatedContent from './AnimatedContent'

const createProjectPoster = (title, category) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111827"/>
          <stop offset="50%" stop-color="#0a0a0f"/>
          <stop offset="100%" stop-color="#13251c"/>
        </linearGradient>
        <radialGradient id="glow" cx="70%" cy="20%" r="65%">
          <stop offset="0%" stop-color="#22ff88" stop-opacity="0.36"/>
          <stop offset="100%" stop-color="#22ff88" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="960" height="540" fill="url(#bg)"/>
      <rect width="960" height="540" fill="url(#glow)"/>
      <circle cx="480" cy="250" r="54" fill="rgba(34,255,136,0.16)" stroke="rgba(255,255,255,0.34)" stroke-width="2"/>
      <path d="M465 220 L465 280 L520 250 Z" fill="#ffffff"/>
      <text x="480" y="370" fill="#ffffff" font-size="48" font-weight="700" text-anchor="middle" font-family="Arial, sans-serif">${title}</text>
      <text x="480" y="420" fill="#b8c2d8" font-size="26" text-anchor="middle" font-family="Arial, sans-serif">${category}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const preloadVideo = (href) => {
  if (!href || document.querySelector(`link[data-video-preload="${href}"]`)) return

  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'video'
  link.href = href
  link.dataset.videoPreload = href
  document.head.appendChild(link)
}

const preloadImage = (src) => new Promise((resolve) => {
  const image = new Image()
  image.onload = resolve
  image.onerror = resolve
  image.src = src
})

const createVideoPoster = (project) => new Promise((resolve) => {
  const video = document.createElement('video')
  const canvas = document.createElement('canvas')
  const timeoutId = window.setTimeout(() => {
    resolve(createProjectPoster(project.title, project.category))
  }, 7000)

  video.muted = true
  video.playsInline = true
  video.preload = 'metadata'
  video.src = project.videoUrl

  const finish = (poster) => {
    window.clearTimeout(timeoutId)
    video.removeAttribute('src')
    video.load()
    resolve(poster)
  }

  video.addEventListener('loadedmetadata', () => {
    const seekTime = Math.min(0.2, Math.max(0, (video.duration || 1) * 0.02))
    video.currentTime = seekTime
  }, { once: true })

  video.addEventListener('seeked', () => {
    const width = video.videoWidth || 960
    const height = video.videoHeight || 540
    const maxWidth = 960
    const ratio = Math.min(1, maxWidth / width)

    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)
    finish(canvas.toDataURL('image/jpeg', 0.76))
  }, { once: true })

  video.addEventListener('error', () => {
    finish(createProjectPoster(project.title, project.category))
  }, { once: true })
})

const Projects = () => {
  const [activeVideo, setActiveVideo] = useState(null)
  const [videoStatus, setVideoStatus] = useState('loading')
  const [videoProgress, setVideoProgress] = useState(0)
  const [isGalleryReady, setIsGalleryReady] = useState(false)
  const [posterMap, setPosterMap] = useState({})

  const projects = [
    {
      id: 1,
      title: '剑仙对决',
      category: 'AI漫剧',
      description: '运用AI真人转漫技术，打造精彩的仙侠对决场景',
      videoUrl: './剑仙对决.mp4',
    },
    {
      id: 2,
      title: '女帝传奇',
      category: 'AI漫剧',
      description: '女帝成长史诗，展现霸气与柔情的完美结合',
      videoUrl: './女帝1.mp4',
    },
    {
      id: 3,
      title: '穿越新纪元',
      category: 'AI漫剧',
      description: '穿越题材AI漫剧，开启全新的冒险篇章',
      videoUrl: './穿越2.0.mp4',
    },
    {
      id: 4,
      title: '神秘之旅',
      category: 'AI漫剧',
      description: '探索神秘世界，揭开未知的面纱',
      videoUrl: './倒霉小橘猫.mp4',
    },
    {
      id: 5,
      title: '机甲大战',
      category: 'AI漫剧',
      description: '震撼机甲对决，热血沸腾的战斗场面',
      videoUrl: './机甲大战.mp4',
    },
    {
      id: 6,
      title: '王子与公主',
      category: 'AI漫剧',
      description: '童话故事AI重现，唯美浪漫的场景',
      videoUrl: './王子与公主.mp4',
    },
    {
      id: 7,
      title: '企业邀请函',
      category: '企业宣传',
      description: '专业企业邀请函视频制作，展现企业风采',
      videoUrl: './企业邀请函.MP4',
    },
    {
      id: 8,
      title: '丧尸医院1',
      category: 'AI漫剧',
      description: '恐怖题材AI漫剧，紧张刺激的剧情体验',
      videoUrl: './丧尸医院1.mp4',
    },
    {
      id: 9,
      title: '丧尸医院2',
      category: 'AI漫剧',
      description: '丧尸医院续作，延续惊悚刺激的故事',
      videoUrl: './丧尸医院2.mp4',
    },
    {
      id: 10,
      title: '沈总她又美又飒',
      category: 'AI漫剧',
      description: '霸道总裁题材AI漫剧，展现女性魅力',
      videoUrl: './沈总她又美又飒.mp4',
    },
    {
      id: 11,
      title: '沈总她又美又飒2',
      category: 'AI漫剧',
      description: '沈总系列续作，精彩剧情继续上演',
      videoUrl: './沈总她又美又飒2.mp4',
    },
  ]

  const galleryItems = useMemo(() => (
    projects.map(project => ({
      image: posterMap[project.id] || createProjectPoster(project.title, project.category),
      text: project.title,
      videoUrl: project.videoUrl,
      description: project.description,
      category: project.category
    }))
  ), [posterMap])

  useEffect(() => {
    let isMounted = true

    Promise.all(projects.map(async (project) => {
      const poster = await createVideoPoster(project)
      await preloadImage(poster)
      return [project.id, poster]
    })).then((entries) => {
      if (isMounted) {
        setPosterMap(Object.fromEntries(entries))
        setIsGalleryReady(true)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  const handleItemClick = (item) => {
    const project = projects.find(p => p.title === item.text)
    if (project) {
      setVideoStatus('loading')
      setVideoProgress(0)
      preloadVideo(project.videoUrl)
      setActiveVideo(project)
    }
  }

  const closeVideo = () => {
    setActiveVideo(null)
  }

  useEffect(() => {
    if (!activeVideo) return

    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
    }
  }, [activeVideo])

  const updateVideoProgress = (video) => {
    if (!video.duration || !video.buffered.length) return

    const bufferedEnd = video.buffered.end(video.buffered.length - 1)
    const nextProgress = Math.min(100, Math.round((bufferedEnd / video.duration) * 100))
    setVideoProgress(nextProgress)
  }

  return (
    <section
      id="projects"
      style={{
        background: '#0a0a0f',
        padding: '100px 0',
        minHeight: '80vh',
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
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            精选作品
          </h2>
        </AnimatedContent>

        <AnimatedContent distance={80} direction="vertical" duration={1.2} ease="power3.out" initialOpacity={0} scale={0.95} threshold={0.2} delay={0.2}>
          <div
            style={{
              height: '600px',
              position: 'relative',
              margin: '0 auto',
              maxWidth: '1200px',
            }}
          >
            {isGalleryReady ? (
              <CircularGallery
                items={galleryItems}
                bend={3}
                textColor="#b8c2d8"
                borderRadius={0.08}
                scrollEase={0.04}
                fontUrl="https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap"
                font="bold 28px Inter"
                scrollSpeed={1.5}
                onItemClick={handleItemClick}
              />
            ) : (
              <div
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <div className="loading-spinner" style={{ width: '44px', height: '44px', borderWidth: '3px' }} />
                <span>作品封面加载中</span>
              </div>
            )}
        </div>
        </AnimatedContent>

        <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginTop: '2rem', fontSize: '0.9rem' }}>
          点击画廊区域锁定后，使用鼠标滚轮查看更多作品，点击作品可播放视频
        </p>

      </div>

      {/* 视频模态框 */}
      {activeVideo && (
        <div
          onClick={closeVideo}
          onWheel={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          onTouchMove={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.96)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(1rem, 3vw, 2rem)',
            zIndex: 9999,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            animation: 'modal-fade-in 0.3s ease',
            overscrollBehavior: 'contain',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 'min(100%, 1080px)',
              maxHeight: 'calc(100vh - 3rem)',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 关闭按钮 */}
            <button
              onClick={closeVideo}
              aria-label="关闭视频"
              style={{
                position: 'absolute',
                top: '0',
                right: '0',
                transform: 'translateY(-120%)',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.24)',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                zIndex: 2,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(34, 255, 136, 0.28)'
                e.currentTarget.style.transform = 'translateY(-120%) rotate(90deg)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'
                e.currentTarget.style.transform = 'translateY(-120%) rotate(0deg)'
              }}
            >
              x
            </button>

            {/* 视频容器 */}
            <div
              style={{
                position: 'relative',
                borderRadius: '1rem',
                overflow: 'hidden',
                background: '#050507',
                boxShadow: '0 24px 90px rgba(0, 0, 0, 0.85)',
              }}
            >
              {videoStatus !== 'ready' && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem',
                    padding: '2rem',
                    color: 'white',
                    background: 'linear-gradient(180deg, rgba(5, 5, 7, 0.92), rgba(5, 5, 7, 0.72))',
                    zIndex: 1,
                    pointerEvents: 'none',
                  }}
                >
                  <div className="loading-spinner" style={{ width: '44px', height: '44px', borderWidth: '3px' }} />
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      {videoStatus === 'buffering' ? '视频缓冲中' : '视频加载中'}
                    </div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                      已加载 {videoProgress}%，网络较慢时请稍候
                    </div>
                  </div>
                </div>
              )}

              <video
                key={activeVideo.videoUrl}
                src={activeVideo.videoUrl}
                controls
                autoPlay
                preload="metadata"
                playsInline
                poster={createProjectPoster(activeVideo.title, activeVideo.category)}
                onLoadedMetadata={(e) => updateVideoProgress(e.currentTarget)}
                onProgress={(e) => updateVideoProgress(e.currentTarget)}
                onWaiting={(e) => {
                  updateVideoProgress(e.currentTarget)
                  setVideoStatus('buffering')
                }}
                onCanPlay={(e) => {
                  updateVideoProgress(e.currentTarget)
                  setVideoStatus('ready')
                }}
                onPlaying={(e) => {
                  updateVideoProgress(e.currentTarget)
                  setVideoStatus('ready')
                }}
                style={{
                  width: '100%',
                  maxHeight: '72vh',
                  display: 'block',
                }}
              />
            </div>

            {/* 视频信息 */}
            <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
              <h4
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: 'white',
                  marginBottom: '0.5rem',
                }}
              >
                {activeVideo.title}
              </h4>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                {activeVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes modal-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}

export default Projects
