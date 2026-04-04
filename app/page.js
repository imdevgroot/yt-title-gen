'use client'
import { useState, useEffect, useRef } from 'react'

const FORMATS = {
  'Curiosity Gap': [
    'The {topic} Secret Nobody Talks About',
    'I Tried {topic} For 30 Days — Here\'s What Happened',
    'What They Don\'t Tell You About {topic}',
    'The Dark Side of {topic} (Nobody Warns You)',
    'Why {topic} Is Not What You Think',
  ],
  'Number List': [
    '7 {topic} Mistakes That Are Killing Your Results',
    '5 {topic} Hacks That Actually Work in {year}',
    '10 Things I Wish I Knew Before Starting {topic}',
    '3 {topic} Tricks Pros Use (But Never Share)',
    '8 Signs You\'re Doing {topic} Wrong',
  ],
  'How To': [
    'How I {topic} (Step-by-Step)',
    'How to Master {topic} in 7 Days',
    'How {topic} Changed My Life in 90 Days',
    'How to {topic} Without Any Experience',
    'How to Finally Make {topic} Work For You',
  ],
  'Fear / Warning': [
    'Stop Doing {topic} Until You Watch This',
    'Why Most People Fail at {topic} (And How to Fix It)',
    'This {topic} Mistake Is Costing You Thousands',
    '{topic} Is Dead — Do This Instead',
    'The Biggest Lie About {topic}',
  ],
  'Story / Personal': [
    'I Made ${amount} From {topic} — Here\'s Exactly How',
    'My Honest {topic} Review After {duration}',
    'I Quit {topic} And Here\'s What Happened',
    'From $0 to ${amount} Using {topic} (Real Story)',
    'How I Built a {topic} Business From Scratch',
  ],
  'Shorts Hook': [
    'This {topic} trick changes everything',
    'Nobody talks about this {topic} secret…',
    '{topic} in 60 seconds (everything you need to know)',
    'POV: You finally understand {topic}',
    'The {topic} hack that broke the internet',
  ],
  'Versus / Comparison': [
    '{topic} vs {alternative} — Which Actually Works?',
    'I Tested Every {topic} Method — Here\'s The Winner',
    'Cheap vs Expensive {topic}: Is It Worth It?',
    'Beginner vs Pro {topic} — The Difference Is Shocking',
    'Free {topic} vs Paid {topic} — Honest Comparison',
  ],
  'Challenge / Experiment': [
    'I Did {topic} Every Day For a Month — Results Inside',
    '30-Day {topic} Challenge: Was It Worth It?',
    'I Followed the #1 {topic} Advice For 14 Days',
    'The {topic} Experiment Nobody Tried (Until Now)',
    'Can You Really Make Money With {topic} in {year}?',
  ],
}

const NICHES = ['AI Tools', 'Make Money Online', 'Fitness', 'Personal Finance', 'Productivity', 'Crypto', 'Real Estate', 'Social Media Growth', 'Dropshipping', 'Investing', 'Mental Health', 'Side Hustles', 'Amazon FBA', 'YouTube Shorts', 'Trading', 'Tech Reviews', 'Coding', 'Freelancing', 'Weight Loss', 'Mindset']

const FORMAT_COLORS = {
  'Curiosity Gap':          { bg: 'rgba(168,85,247,0.12)', text: '#c084fc', border: 'rgba(168,85,247,0.3)' },
  'Number List':            { bg: 'rgba(59,130,246,0.12)',  text: '#60a5fa', border: 'rgba(59,130,246,0.3)'  },
  'How To':                 { bg: 'rgba(34,197,94,0.12)',   text: '#4ade80', border: 'rgba(34,197,94,0.3)'   },
  'Fear / Warning':         { bg: 'rgba(239,68,68,0.12)',   text: '#f87171', border: 'rgba(239,68,68,0.3)'   },
  'Story / Personal':       { bg: 'rgba(251,191,36,0.12)',  text: '#fbbf24', border: 'rgba(251,191,36,0.3)'  },
  'Shorts Hook':            { bg: 'rgba(236,72,153,0.12)',  text: '#f472b6', border: 'rgba(236,72,153,0.3)'  },
  'Versus / Comparison':    { bg: 'rgba(249,115,22,0.12)',  text: '#fb923c', border: 'rgba(249,115,22,0.3)'  },
  'Challenge / Experiment': { bg: 'rgba(20,184,166,0.12)',  text: '#2dd4bf', border: 'rgba(20,184,166,0.3)'  },
}

const TIPS = [
  ['Curiosity gap', 'Make them need to know the answer'],
  ['Specific numbers', '"7 ways" beats "several ways" every time'],
  ['Emotional trigger', 'Fear, hope, or surprise drives clicks'],
  ['Target identity', '"For beginners" tells who it\'s for instantly'],
  ['Power words', 'Secret, mistake, warning, finally, truth'],
  ['Under 60 chars', 'Titles truncate in search — keep them tight'],
]

// SVG Icons
function VideoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function StarIcon({ filled }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )
}

function SaveIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
    </svg>
  )
}

function ShuffleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  )
}

function KeyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
    </svg>
  )
}

function FilterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
    </svg>
  )
}

function CharBadge({ len }) {
  const color = len > 60 ? '#f87171' : len > 50 ? '#fbbf24' : '#4ade80'
  const bg = len > 60 ? 'rgba(239,68,68,0.12)' : len > 50 ? 'rgba(251,191,36,0.12)' : 'rgba(34,197,94,0.12)'
  return (
    <span style={{
      fontSize: 11, fontFamily: 'monospace', padding: '2px 6px', borderRadius: 4,
      color, background: bg, flexShrink: 0, marginTop: 1,
    }}>{len}</span>
  )
}

function CharBar({ len }) {
  const pct = Math.min(100, Math.round((len / 70) * 100))
  const color = len > 60 ? '#f87171' : len > 50 ? '#fbbf24' : '#4ade80'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 4, background: 'var(--bg3)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.15s, background 0.15s' }} />
      </div>
      <span style={{ fontSize: 11, fontFamily: 'monospace', color, minWidth: 28 }}>{len}/70</span>
    </div>
  )
}

function FormatPill({ name, active, onClick }) {
  const c = FORMAT_COLORS[name]
  return (
    <button onClick={onClick} style={{
      padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
      cursor: 'pointer', transition: 'all 0.15s',
      background: active ? c.bg : 'var(--bg3)',
      color: active ? c.text : 'var(--text2)',
      border: `1px solid ${active ? c.border : 'var(--border2)'}`,
    }}>{name}</button>
  )
}

const POWER_WORDS = ['secret','mistake','warning','finally','truth','shocking','never','always','proven','revealed','exposed','hack','trick','banned','hidden']
const EMOTIONAL_WORDS = ['stop','kill','dead','lie','wrong','fail','free','fastest','best','worst','every','real','honest']

function getViralityScore(title) {
  const lower = title.toLowerCase()
  let score = 0
  POWER_WORDS.forEach(w => { if (lower.includes(w)) score += 2 })
  EMOTIONAL_WORDS.forEach(w => { if (lower.includes(w)) score += 1 })
  const len = title.length
  if (len >= 30 && len <= 55) score += 3
  else if (len >= 20 && len < 30) score += 1
  if (/\d/.test(title)) score += 2
  if (title.includes('?')) score += 1
  return Math.min(10, score)
}

function ViralityBadge({ score }) {
  const color = score >= 7 ? '#4ade80' : score >= 4 ? '#fbbf24' : '#f87171'
  const bg = score >= 7 ? 'rgba(74,222,128,0.1)' : score >= 4 ? 'rgba(251,191,36,0.1)' : 'rgba(248,113,113,0.1)'
  const label = score >= 7 ? 'Hot' : score >= 4 ? 'Good' : 'Weak'
  return (
    <span title={`Virality score: ${score}/10`} style={{
      fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 4, flexShrink: 0,
      color, background: bg, border: `1px solid ${color}22`, marginTop: 1, whiteSpace: 'nowrap',
    }}>{score}/10 {label}</span>
  )
}

const MAX_HISTORY = 5

function loadHistory() {
  try { return JSON.parse(localStorage.getItem('yt_topic_history') || '[]') } catch { return [] }
}
function saveHistory(topics) {
  try { localStorage.setItem('yt_topic_history', JSON.stringify(topics)) } catch {}
}

export default function YTTitleGen() {
  const [topic, setTopic] = useState('')
  const [alternative, setAlternative] = useState('')
  const [amount, setAmount] = useState('5,000')
  const [duration, setDuration] = useState('6 months')
  const [year] = useState(new Date().getFullYear())
  const [selectedFormats, setSelectedFormats] = useState(Object.keys(FORMATS))
  const [generated, setGenerated] = useState([])
  const [generating, setGenerating] = useState(false)
  const [copied, setCopied] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [showFavs, setShowFavs] = useState(false)
  const [recentTopics, setRecentTopics] = useState([])
  const [showTopPicksOnly, setShowTopPicksOnly] = useState(false)
  const resultsRef = useRef(null)

  // Fixed hydration: load history in useEffect, not during render
  useEffect(() => {
    setRecentTopics(loadHistory())
  }, [])

  const fill = (t) => t
    .replace(/{topic}/g, topic || '[YOUR TOPIC]')
    .replace(/{alternative}/g, alternative || '[ALTERNATIVE]')
    .replace(/{amount}/g, amount)
    .replace(/{duration}/g, duration)
    .replace(/{year}/g, year)

  const generate = () => {
    if (!topic.trim()) return
    setGenerating(true)
    setGenerated([])
    setShowTopPicksOnly(false)
    const trimmed = topic.trim()
    const hist = [trimmed, ...loadHistory().filter(t => t !== trimmed)].slice(0, MAX_HISTORY)
    saveHistory(hist)
    setRecentTopics(hist)
    setTimeout(() => {
      const results = []
      for (const fmt of selectedFormats) {
        for (const t of FORMATS[fmt]) {
          results.push({ format: fmt, title: fill(t) })
        }
      }
      results.sort(() => Math.random() - 0.5)
      setGenerated(results)
      setGenerating(false)
      // Auto-scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }, 400)
  }

  const toggleFormat = (fmt) => {
    setSelectedFormats(prev =>
      prev.includes(fmt) ? prev.filter(f => f !== fmt) : [...prev, fmt]
    )
  }

  const copyTitle = (title) => {
    navigator.clipboard.writeText(title)
    setCopied(title)
    setTimeout(() => setCopied(null), 2000)
  }

  const copyAll = () => {
    const list = showTopPicksOnly ? topPicks : generated
    navigator.clipboard.writeText(list.map(g => g.title).join('\n'))
    setCopied('all')
    setTimeout(() => setCopied(null), 2000)
  }

  const exportTxt = () => {
    const list = showTopPicksOnly ? topPicks : generated
    const lines = [`YouTube Titles: ${topic}`, `Generated: ${new Date().toLocaleDateString()}`, '']
    const byFormat = {}
    list.forEach(g => {
      if (!byFormat[g.format]) byFormat[g.format] = []
      byFormat[g.format].push(g.title)
    })
    Object.entries(byFormat).forEach(([fmt, titles]) => {
      lines.push(`--- ${fmt} ---`)
      titles.forEach(t => lines.push(t))
      lines.push('')
    })
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `yt-titles-${topic.replace(/\s+/g, '-').toLowerCase()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const toggleFavorite = (title) => {
    setFavorites(prev => prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title])
  }

  const showVersus = selectedFormats.includes('Versus / Comparison')
  const topPicks = generated.filter(g => getViralityScore(g.title) >= 7)
  const displayList = showTopPicksOnly ? topPicks : generated

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>

      {/* Header */}
      <header className="animate-slide-down" style={{
        background: 'var(--bg2)',
        borderBottom: '1px solid var(--border)',
        padding: '16px 24px',
        position: 'sticky', top: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444',
          }}>
            <VideoIcon />
          </div>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', margin: 0, letterSpacing: -0.3 }}>YouTube Title Generator</h1>
            <p style={{ fontSize: 12, color: 'var(--text2)', margin: 0 }}>8 proven formats · instant · free · no AI needed</p>
          </div>
        </div>
        {favorites.length > 0 && (
          <button onClick={() => setShowFavs(!showFavs)} style={{
            background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)',
            color: '#fbbf24', borderRadius: 8, padding: '6px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 7,
          }}>
            <StarIcon filled />
            {favorites.length} saved
          </button>
        )}
      </header>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Favorites */}
        {showFavs && favorites.length > 0 && (
          <div className="animate-slide-down" style={{ background: 'var(--bg2)', border: '1px solid rgba(251,191,36,0.25)', borderRadius: 14, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h2 style={{ fontSize: 14, fontWeight: 700, color: '#fbbf24', margin: 0, display: 'flex', alignItems: 'center', gap: 7 }}>
                <StarIcon filled /> Saved Titles
              </h2>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => { navigator.clipboard.writeText(favorites.join('\n')); setCopied('favs'); setTimeout(() => setCopied(null), 2000) }}
                  style={{ ...smallBtn, color: '#fbbf24', border: '1px solid rgba(251,191,36,0.3)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  {copied === 'favs' ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy all</>}
                </button>
                <button onClick={() => setFavorites([])} style={{ ...smallBtn, color: '#f87171' }}>Clear</button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {favorites.map((title, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg3)', borderRadius: 8, padding: '10px 14px' }}>
                  <span style={{ flex: 1, fontSize: 13, color: 'var(--text)' }}>{title}</span>
                  <CharBadge len={title.length} />
                  <button onClick={() => toggleFavorite(title)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fbbf24' }}>
                    <StarIcon filled />
                  </button>
                  <button onClick={() => copyTitle(title)} style={{ ...smallBtn, display: 'flex', alignItems: 'center', gap: 4 }}>
                    {copied === title ? <CheckIcon /> : <CopyIcon />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="animate-fade-up" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: 1, margin: 0 }}>1. Enter your topic</h2>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
              placeholder="e.g. dropshipping, ChatGPT, intermittent fasting..."
              style={{
                flex: 1, minWidth: 200,
                background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 10,
                padding: '12px 16px', fontSize: 14, color: 'var(--text)', outline: 'none',
                transition: 'border-color 0.15s',
              }}
              onFocus={e => e.target.style.borderColor = '#ef4444'}
              onBlur={e => e.target.style.borderColor = 'var(--border2)'}
            />
            <button onClick={generate} disabled={!topic.trim() || generating} style={{
              background: topic.trim() ? '#ef4444' : 'var(--bg3)',
              color: topic.trim() ? '#fff' : 'var(--text3)',
              border: 'none', borderRadius: 10, padding: '12px 22px',
              fontSize: 14, fontWeight: 700, cursor: topic.trim() ? 'pointer' : 'not-allowed',
              transition: 'all 0.15s', whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              {generating ? 'Generating…' : <><SendIcon /> Generate</>}
            </button>
          </div>

          {/* Live char bar */}
          {topic.length > 0 && (
            <div>
              <p style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 0.5 }}>Topic length</p>
              <CharBar len={topic.length} />
            </div>
          )}

          {/* Quick picks */}
          <div>
            <p style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>Quick picks</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {NICHES.map(n => (
                <button key={n} onClick={() => setTopic(n)} style={{
                  fontSize: 12, background: topic === n ? 'rgba(239,68,68,0.1)' : 'var(--bg3)',
                  border: `1px solid ${topic === n ? 'rgba(239,68,68,0.4)' : 'var(--border2)'}`,
                  color: topic === n ? '#ef4444' : 'var(--text2)', borderRadius: 20, padding: '5px 13px',
                  cursor: 'pointer', transition: 'all 0.15s', minHeight: 32,
                }}>
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Recent topics */}
          {recentTopics.length > 0 && (
            <div>
              <p style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>Recent</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {recentTopics.map(t => (
                  <button key={t} onClick={() => setTopic(t)} style={{
                    fontSize: 12, background: topic === t ? 'rgba(239,68,68,0.1)' : 'var(--bg3)',
                    border: `1px solid ${topic === t ? 'rgba(239,68,68,0.4)' : 'var(--border2)'}`,
                    color: topic === t ? '#ef4444' : 'var(--text2)', borderRadius: 20, padding: '4px 12px',
                    cursor: 'pointer', transition: 'all 0.15s', minHeight: 28,
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {t}
                  </button>
                ))}
                <button onClick={() => { saveHistory([]); setRecentTopics([]) }} style={{
                  fontSize: 11, background: 'none', border: 'none', color: 'var(--text3)',
                  cursor: 'pointer', textDecoration: 'underline', padding: '4px 6px',
                }}>clear</button>
              </div>
            </div>
          )}

          {/* Advanced */}
          <details>
            <summary style={{ cursor: 'pointer', fontSize: 13, color: 'var(--text2)', listStyle: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
              <SettingsIcon /> Advanced options
            </summary>
            <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              {[
                { label: 'Revenue amount', val: amount, set: setAmount, placeholder: '5,000', width: 100 },
                { label: 'Duration', val: duration, set: setDuration, placeholder: '6 months', width: 120 },
                ...(showVersus ? [{ label: 'Alternative (vs.)', val: alternative, set: setAlternative, placeholder: 'e.g. Shopify', width: 130 }] : []),
              ].map(({ label, val, set, placeholder, width }) => (
                <div key={label}>
                  <label style={{ display: 'block', fontSize: 11, color: 'var(--text3)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</label>
                  <input value={val} onChange={e => set(e.target.value)} placeholder={placeholder}
                    style={{ width, background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 7, padding: '6px 10px', fontSize: 13, color: 'var(--text)', outline: 'none' }} />
                </div>
              ))}
            </div>
          </details>
        </div>

        {/* Format filter */}
        <div className="animate-fade-up" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: 24 }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>2. Choose formats</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {Object.keys(FORMATS).map(fmt => (
              <FormatPill key={fmt} name={fmt} active={selectedFormats.includes(fmt)} onClick={() => toggleFormat(fmt)} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => setSelectedFormats(Object.keys(FORMATS))}
              style={{ fontSize: 12, color: 'var(--text3)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
              Select all
            </button>
            <button onClick={() => setSelectedFormats([])}
              style={{ fontSize: 12, color: 'var(--text3)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
              Clear all
            </button>
          </div>
        </div>

        {/* Skeleton loading */}
        {generating && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 48, borderRadius: 10, animationDelay: `${i * 0.07}s` }} />
            ))}
          </div>
        )}

        {/* Legend */}
        {generated.length > 0 && (
          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text2)', paddingLeft: 2, flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} /> Under 50 — ideal
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fbbf24', display: 'inline-block' }} /> 50–60 — OK
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f87171', display: 'inline-block' }} /> 60+ — may truncate
            </span>
          </div>
        )}

        {/* Results */}
        {generated.length > 0 && (
          <div ref={resultsRef} className="animate-fade-up" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', margin: 0 }}>
                  {displayList.length} Title Ideas
                  <span style={{ marginLeft: 8, fontSize: 12, color: 'var(--text3)', fontWeight: 400 }}>for &quot;{topic}&quot;</span>
                </h2>
                {topPicks.length > 0 && (
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: 'rgba(74,222,128,0.12)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.3)', whiteSpace: 'nowrap' }}>
                    {topPicks.length} Hot titles
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {topPicks.length > 0 && (
                  <button onClick={() => setShowTopPicksOnly(!showTopPicksOnly)} style={{
                    ...smallBtn,
                    background: showTopPicksOnly ? 'rgba(74,222,128,0.12)' : 'var(--bg3)',
                    color: showTopPicksOnly ? '#4ade80' : 'var(--text2)',
                    border: `1px solid ${showTopPicksOnly ? 'rgba(74,222,128,0.3)' : 'var(--border2)'}`,
                    display: 'flex', alignItems: 'center', gap: 5,
                  }}>
                    <FilterIcon /> {showTopPicksOnly ? 'Show All' : 'Top Picks'}
                  </button>
                )}
                <button onClick={exportTxt} style={{ ...smallBtn, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <SaveIcon /> Export .txt
                </button>
                <button onClick={copyAll} style={{ ...smallBtn, display: 'flex', alignItems: 'center', gap: 5 }}>
                  {copied === 'all' ? <><CheckIcon /> Copied!</> : <><CopyIcon /> Copy all</>}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }} className="stagger">
              {displayList.map((g, i) => {
                const c = FORMAT_COLORS[g.format]
                const isFav = favorites.includes(g.title)
                const isShortsReady = g.format === 'Shorts Hook' || g.title.length <= 50
                const score = getViralityScore(g.title)
                return (
                  <div key={i} className="animate-fade-up" style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    padding: '10px 12px', borderRadius: 10, transition: 'background 0.15s', cursor: 'default',
                    borderLeft: score >= 7 ? '2px solid rgba(74,222,128,0.3)' : '2px solid transparent',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{
                      fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20, flexShrink: 0,
                      marginTop: 1, background: c.bg, color: c.text, border: `1px solid ${c.border}`,
                    }}>{g.format}</span>
                    <span style={{ flex: 1, fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{g.title}</span>
                    {isShortsReady && <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 4, background: 'rgba(236,72,153,0.1)', color: '#f472b6', border: '1px solid rgba(236,72,153,0.25)', flexShrink: 0, marginTop: 2, whiteSpace: 'nowrap' }}>Shorts</span>}
                    <ViralityBadge score={score} />
                    <CharBadge len={g.title.length} />
                    <button onClick={() => toggleFavorite(g.title)}
                      title={isFav ? 'Remove favorite' : 'Save favorite'}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: isFav ? '#fbbf24' : 'var(--text3)', flexShrink: 0, padding: '2px 3px' }}>
                      <StarIcon filled={isFav} />
                    </button>
                    <button onClick={() => copyTitle(g.title)}
                      style={{ ...smallBtn, flexShrink: 0, marginTop: -1, display: 'flex', alignItems: 'center', gap: 4 }}>
                      {copied === g.title ? <CheckIcon /> : <CopyIcon />}
                    </button>
                  </div>
                )
              })}
            </div>

            <button onClick={generate} style={{
              marginTop: 16, fontSize: 13, color: '#ef4444', background: 'none', border: 'none',
              cursor: 'pointer', fontWeight: 600, padding: '6px 0',
              display: 'flex', alignItems: 'center', gap: 7,
            }}>
              <ShuffleIcon /> Regenerate (reshuffle)
            </button>
          </div>
        )}

        {/* Tips */}
        <div className="animate-fade-up" style={{
          background: 'linear-gradient(135deg, #1a0a0a 0%, #1a1010 100%)',
          border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 14, padding: 24,
        }}>
          <h3 style={{ fontSize: 15, fontWeight: 800, color: '#ef4444', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <KeyIcon /> What Makes a Title Go Viral
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {TIPS.map(([title, desc]) => (
              <div key={title} style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(239,68,68,0.12)',
                borderRadius: 10, padding: '12px 14px',
              }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#f0f0f0', marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 12, color: '#a0a0a0', lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

const smallBtn = {
  background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text2)',
  borderRadius: 7, padding: '5px 10px', fontSize: 12, cursor: 'pointer', transition: 'all 0.15s',
}
