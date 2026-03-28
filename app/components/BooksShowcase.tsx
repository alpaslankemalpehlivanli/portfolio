'use client'

import { useState } from 'react'
import Image from 'next/image'
import FlipBook from './FlipBook'
import { bangers } from '../fonts'
import { getProfilePages } from './books/profile-pages'
import { getProjectPages } from './books/project-pages'
import { getAchievementPages } from './books/achievement-pages'

const B = bangers.className
const Y = '#FFE033'
const R = '#E8001F'
const BL = '#1A5FD4'
const K = '#0D0D0D'
const CR = '#FFF8E7'

const books = [
  {
    id: 'profile',
    label: 'Profile',
    accent: Y,
    accentText: K,
    cover: '/cover1.png',
    getPages: getProfilePages,
  },
  {
    id: 'projects',
    label: 'Projects',
    accent: R,
    accentText: '#ffffff',
    cover: '/cover2.png',
    getPages: getProjectPages,
  },
  {
    id: 'achievements',
    label: 'Achievements',
    accent: BL,
    accentText: '#ffffff',
    cover: '/cover3.png',
    getPages: getAchievementPages,
  },
]

export default function BooksShowcase() {
  const [activeBook, setActiveBook] = useState<string | null>(null)
  const active = books.find((b) => b.id === activeBook)

  if (active) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: K }}>

        <button
          onClick={() => setActiveBook(null)}
          className={`${B} fixed z-[200] text-sm tracking-widest px-4 py-2 transition-transform hover:-translate-y-0.5`}
          style={{
            left: 'calc(50% - 650px)',
            top: 'calc(50% - 314px)',
            background: Y, color: K,
            border: `3px solid ${K}`,
            boxShadow: `4px 4px 0 ${K}`,
          }}
        >
          ← BACK TO LIBRARY
        </button>

        <FlipBook
          accentColor={active.accent}
          accentText={active.accentText}
          width={480}
          height={660}
        >
          {active.getPages()}
        </FlipBook>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: CR }}>

      {/* Halftone bg */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.10) 1.5px, transparent 1.5px)',
        backgroundSize: '11px 11px',
      }} />

      {/* Top bar */}
      <div className="relative shrink-0 flex items-center justify-between px-6 py-3"
        style={{ background: K, borderBottom: `4px solid ${K}` }}>
        <span className={`${B} text-sm tracking-[0.4em]`} style={{ color: Y }}>
          ★ &nbsp; THE LIBRARY &nbsp; ★
        </span>
        <span className={`${B} text-xs tracking-widest`} style={{ color: 'rgba(255,224,51,0.4)' }}>
          SELECT A VOLUME
        </span>
      </div>

      {/* Panels */}
      <div className="relative flex-1 flex items-center justify-center gap-8 p-10 flex-wrap">
        {books.map((book, idx) => (
          <button
            key={book.id}
            onClick={() => setActiveBook(book.id)}
            className="group flex flex-col overflow-hidden"
            style={{
              width: '230px',
              height: '330px',
              border: `4px solid ${K}`,
              boxShadow: `6px 6px 0 ${K}`,
              background: CR,
              marginTop: idx === 1 ? '-20px' : '0px',
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = idx === 1 ? 'translateY(-28px)' : 'translateY(-8px)'
              e.currentTarget.style.boxShadow = `9px 9px 0 ${K}`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = idx === 1 ? 'translateY(-20px)' : ''
              e.currentTarget.style.boxShadow = `6px 6px 0 ${K}`
            }}
          >
            {/* Spine accent bar */}
            <div style={{
              background: book.accent,
              color: book.accentText,
              borderBottom: `4px solid ${K}`,
              padding: '10px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexShrink: 0,
            }}>
              <span className={`${B} text-xl tracking-widest`}>{book.label.toUpperCase()}</span>
              <span className={`${B} text-xs`} style={{ opacity: 0.7 }}>VOL.{idx + 1}</span>
            </div>

            {/* Cover body */}
            <div className="flex-1 relative overflow-hidden">
              <Image
                src={book.cover}
                alt={book.label}
                fill
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                sizes="230px"
              />
            </div>

            {/* CTA strip */}
            <div
              className={`${B} text-center text-xs tracking-[0.35em] py-2 shrink-0`}
              style={{
                borderTop: `3px solid ${K}`,
                background: K,
                color: Y,
                opacity: 0.85,
              }}
            >
              TAP TO READ ➤
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
