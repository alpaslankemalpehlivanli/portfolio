'use client'

import { useRef, useEffect, useState } from 'react'
import HTMLFlipBook from 'react-pageflip'
import { bangers } from '../fonts'

const K = '#0D0D0D'

interface FlipBookProps {
  children: React.ReactNode
  width?: number
  height?: number
  accentColor?: string
  accentText?: string
}

export default function FlipBook({
  children,
  width = 480,
  height = 660,
  accentColor = '#FFE033',
  accentText = K,
}: FlipBookProps) {
  const [mounted, setMounted] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const bookRef = useRef<any>(null)

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <div style={{ width: width * 2, height, background: '#1a1a1a', border: `4px solid ${K}` }} />
    )
  }

  const btn: React.CSSProperties = {
    width: 56, height: 56,
    background: accentColor, color: accentText,
    border: `3px solid ${K}`, boxShadow: `4px 4px 0 ${K}`,
    fontFamily: `${bangers.style.fontFamily}, cursive`,
    fontSize: 24, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, transition: 'transform 0.1s',
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
      <div style={{ width: 176, height, position: 'relative', flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <button
            disabled={currentPage === 0}
            style={{ ...btn, opacity: currentPage === 0 ? 0.25 : 1, cursor: currentPage === 0 ? 'default' : 'pointer' }}
            onMouseEnter={e => { if (currentPage > 0) (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = '' }}
            onClick={() => bookRef.current?.pageFlip().flipPrev()}>←</button>
        </div>
      </div>

      <div style={{ border: `4px solid ${K}`, boxShadow: `8px 8px 0 ${K}`, flexShrink: 0 }}>
        <HTMLFlipBook
          ref={bookRef}
          width={width} height={height} size="fixed"
          minWidth={width} maxWidth={width} minHeight={height} maxHeight={height}
          startPage={0} drawShadow={false} flippingTime={600} usePortrait={false}
          startZIndex={0} autoSize={false} maxShadowOpacity={0}
          showCover={true} mobileScrollSupport={true} clickEventForward={false}
          useMouseEvents={true} swipeDistance={999} showPageCorners={false}
          disableFlipByClick={true} className="" style={{}}
          onFlip={(e: any) => setCurrentPage(e.data)}>
          {children}
        </HTMLFlipBook>
      </div>

      <div style={{ width: 176, flexShrink: 0, display: 'flex', alignItems: 'center' }}>
        <button style={btn}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = '' }}
          onClick={() => bookRef.current?.pageFlip().flipNext()}>→</button>
      </div>
    </div>
  )
}
