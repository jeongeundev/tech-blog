'use client'

import { useEffect, useId, useState } from 'react'
import { useTheme } from 'next-themes'

export default function Mermaid({ chart }: { chart: string }) {
  const { resolvedTheme } = useTheme()
  const id = 'mermaid-' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const [svg, setSvg] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: resolvedTheme === 'dark' ? 'dark' : 'default',
      })
      try {
        const { svg } = await mermaid.render(id, chart)
        if (!cancelled) setSvg(svg)
      } catch (e) {
        if (!cancelled) setError(String(e))
      }
    })
    return () => {
      cancelled = true
    }
  }, [chart, id, resolvedTheme])

  if (error) return <pre>{error}</pre>
  return (
    <div className="not-prose my-6 flex justify-center" dangerouslySetInnerHTML={{ __html: svg }} />
  )
}
