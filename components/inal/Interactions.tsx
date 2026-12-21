'use client'

import { useEffect } from 'react'

export default function Interactions() {
  useEffect(() => {
    // Load once, after hydration. The canvas and image controls need a live DOM.
    void import('@/lib/inal/initialize')
  }, [])
  return null
}
