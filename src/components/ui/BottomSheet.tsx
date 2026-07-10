'use client'

import { useEffect, useRef, useState, useCallback, ReactNode } from 'react'

interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  title?: string
}

export default function BottomSheet({ isOpen, onClose, children, title }: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startY, setStartY] = useState(0)
  const [currentY, setCurrentY] = useState(0)

  // Handle drag start
  const handleDragStart = useCallback((clientY: number) => {
    setIsDragging(true)
    setStartY(clientY)
    setCurrentY(0)
  }, [])

  // Handle drag move
  const handleDragMove = useCallback((clientY: number) => {
    if (!isDragging) return
    const delta = clientY - startY
    // Only allow dragging down
    if (delta > 0) {
      setCurrentY(delta)
    }
  }, [isDragging, startY])

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    if (!isDragging) return
    setIsDragging(false)

    // If dragged more than 100px, close
    if (currentY > 100) {
      onClose()
    }
    setCurrentY(0)
  }, [isDragging, currentY, onClose])

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientY)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientY)
  }

  const handleTouchEnd = () => {
    handleDragEnd()
  }

  // Mouse events (for desktop testing)
  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.clientY)
  }

  const handleMouseMove = useCallback((e: MouseEvent) => {
    handleDragMove(e.clientY)
  }, [handleDragMove])

  const handleMouseUp = useCallback(() => {
    handleDragEnd()
  }, [handleDragEnd])

  // Global mouse events for drag
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  // Prevent body scroll when open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  const sheetStyle: React.CSSProperties = {
    transform: isOpen
      ? `translateY(${currentY}px)`
      : 'translateY(100%)',
    transition: isDragging ? 'none' : undefined,
  }

  return (
    <>
      {/* Overlay - only on mobile */}
      <div
        className={`bottom-sheet-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        className={`bottom-sheet ${isOpen ? 'open' : ''} safe-bottom`}
        style={sheetStyle}
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Filtres'}
      >
        {/* Handle - draggable area */}
        <div
          className="bottom-sheet-handle"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          role="button"
          aria-label="Fermer en glissant vers le bas"
          tabIndex={0}
        />

        {/* Title (optional, shown on mobile) */}
        {title && (
          <div
            style={{
              padding: '0 var(--space-4) var(--space-3)',
              borderBottom: '1px solid var(--border-default)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            className="md:hidden"
          >
            <h2 style={{
              fontSize: 'var(--text-lg)',
              fontWeight: 'var(--weight-semibold)',
              margin: 0,
            }}>
              {title}
            </h2>
            <button
              onClick={onClose}
              className="touch-target"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Fermer"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Content */}
        <div ref={contentRef} className="bottom-sheet-content">
          {children}
        </div>
      </div>
    </>
  )
}
