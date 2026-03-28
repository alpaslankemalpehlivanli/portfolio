'use client'

import React from 'react'
import { bangers } from '../fonts'

const K = '#0D0D0D'
const CR = '#FFF8E7'

interface BookPageProps {
  number: number
  title: string
  accentColor?: string
  accentText?: string
}

const BookPage = React.forwardRef<HTMLDivElement, BookPageProps>(
  ({ number, title, accentColor = '#FFE033', accentText = K }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          width: '100%',
          height: '100%',
          background: CR,
          borderRight: `2px solid ${K}`,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          userSelect: 'none',
        }}
      >
        {/* Halftone bg */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.10) 1.5px, transparent 1.5px)',
          backgroundSize: '10px 10px',
        }} />

        {/* Caption bar */}
        <div
          className={bangers.className}
          style={{
            background: accentColor,
            color: accentText,
            borderBottom: `3px solid ${K}`,
            padding: '10px 16px',
            fontSize: '22px',
            letterSpacing: '0.06em',
            flexShrink: 0,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {title}
        </div>

        {/* Body */}
        <div style={{ flex: 1, position: 'relative', zIndex: 1 }} />

        {/* Page number */}
        <div
          className={bangers.className}
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            zIndex: 2,
            background: K,
            color: '#ffffff',
            fontSize: '11px',
            letterSpacing: '0.1em',
            padding: '2px 7px',
            border: `2px solid ${K}`,
          }}
        >
          {number}
        </div>
      </div>
    )
  }
)

BookPage.displayName = 'BookPage'
export default BookPage
