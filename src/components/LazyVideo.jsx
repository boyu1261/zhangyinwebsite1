import { useEffect, useRef, useState } from 'react';

const LazyVideo = ({
  src,
  poster,
  className = '',
  autoplay = false,
  muted = true,
  loop = false,
  playsInline = true,
  onLoaded = () => {},
  ...props
}) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '200px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !videoRef.current) return;

    const video = videoRef.current;
    video.load();

    const handleLoaded = () => {
      setIsLoaded(true);
      onLoaded();
    };

    video.addEventListener('loadeddata', handleLoaded);
    video.addEventListener('error', handleLoaded);

    return () => {
      video.removeEventListener('loadeddata', handleLoaded);
      video.removeEventListener('error', handleLoaded);
    };
  }, [isInView, onLoaded]);

  return (
    <div ref={containerRef} className={`lazy-video-container ${className}`}>
      {poster && !isLoaded && (
        <img
          src={poster}
          alt=""
          className="lazy-video-poster"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.3s ease',
            opacity: isLoaded ? 0 : 1,
          }}
        />
      )}
      <video
        ref={videoRef}
        src={src}
        autoPlay={autoplay && isLoaded}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        preload={isInView ? 'metadata' : 'none'}
        style={{
          ...props.style,
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
        {...props}
      />
    </div>
  );
};

export default LazyVideo;