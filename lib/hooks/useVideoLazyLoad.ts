'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface UseVideoLazyLoadOptions {
  threshold?: number
  rootMargin?: string
  preload?: 'none' | 'metadata' | 'auto'
}

export function useVideoLazyLoad<T extends HTMLElement>(
  options: UseVideoLazyLoadOptions = {}
) {
  const { threshold = 0.1, rootMargin = '200px', preload = 'none' } = options
  const ref = useRef<T>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isInView, setIsInView] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          setShouldLoad(true)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin])

  const playVideo = useCallback(() => {
    if (videoRef.current && shouldLoad) {
      videoRef.current.play().catch(() => {
        // Autoplay was prevented, this is fine
      })
    }
  }, [shouldLoad])

  const pauseVideo = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoad) return

    const handleCanPlay = () => {
      setIsLoaded(true)
    }

    video.addEventListener('canplay', handleCanPlay)

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
    }
  }, [shouldLoad])

  return {
    containerRef: ref,
    videoRef,
    isInView,
    isLoaded,
    shouldLoad,
    playVideo,
    pauseVideo,
    videoProps: {
      ref: videoRef,
      preload: shouldLoad ? 'auto' : preload,
      playsInline: true,
      muted: true,
      loop: true,
    },
  }
}
