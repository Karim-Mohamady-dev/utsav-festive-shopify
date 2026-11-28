import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Globe, Heart, Minus, Plus, ShoppingBag, Sparkle, Sun, Trash, Users, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n.ts'

type GarmentKind = 'lehenga' | 'kurta' | 'kids' | 'anarkali' | 'nehru' | 'little'
type Cat = 'women' | 'men' | 'kids'
type FamilyId = 'sharma' | 'patel' | 'iyer'
type Role = 'mom' | 'dad' | 'kid'

const ADULT_SIZES = ['XS', 'S', 'M', 'L', 'XL']
const KID_SIZES = ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
const GOLD = '#c9a227'
const BAG_KEY = 'utsav-festive-shopify-bag'

type Product = { id: string; kind: GarmentKind; price: number; cat: Cat; main: string; accent: string; kid: boolean }
const PRODUCTS: Product[] = [
  { id: 'p1', kind: 'lehenga', price: 129, cat: 'women', main: '#6b1220', accent: '#c9a227', kid: false },
  { id: 'p2', kind: 'kurta', price: 89, cat: 'men', main: '#f59e0b', accent: '#6b1220', kid: false },
  { id: 'p3', kind: 'kids', price: 59, cat: 'kids', main: '#14532d', accent: '#c9a227', kid: true },
  { id: 'p4', kind: 'anarkali', price: 119, cat: 'women', main: '#14532d', accent: '#e8c85a', kid: false },
  { id: 'p5', kind: 'nehru', price: 79, cat: 'men', main: '#1e3a8a', accent: '#c9a227', kid: false },
  { id: 'p6', kind: 'little', price: 54, cat: 'kids', main: '#ea580c', accent: '#facc15', kid: true },
]

type TwinItem = { role: Role; kind: GarmentKind; price: number; main: string; accent: string; productRef?: string; nameKey?: string; size: string }
type Family = { id: FamilyId; name: string; themeKey: string; descKey: string; main: string; dark: string; light: string; soft: string; bundle: number; items: TwinItem[] }
const FAMILIES: Family[] = [
  {
    id: 'sharma', name: 'The Sharma Family', themeKey: 'themeMaroon', descKey: 'sharmaDesc',
    main: '#6b1220', dark: '#4a0b16', light: '#f3d9a4', soft: '#fdf0d5', bundle: 249,
    items: [
      { role: 'mom', kind: 'lehenga', price: 129, main: '#6b1220', accent: '#c9a227', productRef: 'p1', size: 'M' },
      { role: 'dad', kind: 'kurta', price: 89, main: '#6b1220', accent: '#c9a227', productRef: 'p2', size: 'L' },
      { role: 'kid', kind: 'kids', price: 59, main: '#6b1220', accent: '#f59e0b', productRef: 'p3', size: '4-5Y' },
    ],
  },
  {
    id: 'patel', name: 'The Patel Family', themeKey: 'themeEmerald', descKey: 'patelDesc',
    main: '#14532d', dark: '#0b3d20', light: '#bbe6c8', soft: '#e6f5ea', bundle: 229,
    items: [
      { role: 'mom', kind: 'anarkali', price: 119, main: '#14532d', accent: '#e8c85a', productRef: 'p4', size: 'M' },
      { role: 'dad', kind: 'nehru', price: 79, main: '#14532d', accent: '#c9a227', productRef: 'p5', size: 'L' },
      { role: 'kid', kind: 'little', price: 54, main: '#14532d', accent: '#facc15', productRef: 'p6', size: '4-5Y' },
    ],
  },
  {
    id: 'iyer', name: 'The Iyer Family', themeKey: 'themeBlue', descKey: 'iyerDesc',
    main: '#1e3a8a', dark: '#12275e', light: '#c3d4f5', soft: '#e8eefc', bundle: 269,
    items: [
      { role: 'mom', kind: 'lehenga', price: 139, main: '#1e3a8a', accent: '#c9a227', nameKey: 'iyerMom', size: 'M' },
      { role: 'dad', kind: 'kurta', price: 95, main: '#1e3a8a', accent: '#e8c85a', nameKey: 'iyerDad', size: 'L' },
      { role: 'kid', kind: 'kids', price: 64, main: '#1e3a8a', accent: '#f59e0b', nameKey: 'iyerKid', size: '6-7Y' },
    ],
  },
]

type BagItem = { key: string; label: string; detail: string; price: number; qty: number; kind: GarmentKind; main: string; accent: string }

function loadBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(BAG_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as BagItem[]
    return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.price === 'number' && i.qty > 0) : []
  } catch { return [] }
}

const money = (n: number) => `$${n}`

/* ---------- SVG visuals: garments, garlands, diyas (all drawn, no photos) ---------- */

function Garment({ kind, main, accent, className }: { kind: GarmentKind; main: string; accent: string; className?: string }) {
  const gold = GOLD
  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label="Festive garment illustration">
      <ellipse cx="100" cy="224" rx="62" ry="8" fill="#00000018" />
      {kind === 'lehenga' && (
        <g>
          <path d="M74 52 L126 52 L121 108 L79 108 Z" fill={main} />
          <path d="M74 52 L126 52 L121 108 L79 108 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M79 108 L121 108 L152 208 L48 208 Z" fill={main} />
          <path d="M79 108 L121 108 L152 208 L48 208 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M56 196 L144 196" stroke={gold} strokeWidth="4" />
          <path d="M64 168 L136 168" stroke={accent} strokeWidth="2" strokeDasharray="6 5" />
          <circle cx="100" cy="76" r="5" fill={gold} />
          <circle cx="88" cy="88" r="3" fill={accent} />
          <circle cx="112" cy="88" r="3" fill={accent} />
          <path d="M126 52 Q150 90 138 140" fill="none" stroke={accent} strokeWidth="10" strokeLinecap="round" opacity="0.85" />
          <circle cx="100" cy="38" r="11" fill="#e9c9a4" />
          <path d="M89 36 Q100 24 111 36 Q100 30 89 36Z" fill="#2e2118" />
        </g>
      )}
      {kind === 'anarkali' && (
        <g>
          <path d="M76 50 L124 50 L118 104 L82 104 Z" fill={main} />
          <path d="M82 104 L118 104 L158 212 L42 212 Z" fill={main} />
          <path d="M82 104 L118 104 L158 212 L42 212 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M52 200 L148 200" stroke={gold} strokeWidth="4" />
          <path d="M100 104 L100 212" stroke={accent} strokeWidth="2" strokeDasharray="4 6" />
          <path d="M86 130 L114 130 M80 160 L120 160" stroke={accent} strokeWidth="1.5" strokeDasharray="4 5" />
          <circle cx="100" cy="74" r="5" fill={gold} />
          <circle cx="100" cy="38" r="11" fill="#e9c9a4" />
          <path d="M89 36 Q100 24 111 36 Q100 30 89 36Z" fill="#2e2118" />
        </g>
      )}
      {kind === 'kurta' && (
        <g>
          <path d="M62 52 L138 52 L146 214 L54 214 Z" fill={main} />
          <path d="M62 52 L138 52 L146 214 L54 214 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M88 52 L100 64 L112 52" fill="none" stroke={gold} strokeWidth="3" />
          <path d="M100 64 L100 130" stroke={gold} strokeWidth="2" />
          <circle cx="100" cy="82" r="3.5" fill={accent} />
          <circle cx="100" cy="102" r="3.5" fill={accent} />
          <circle cx="100" cy="122" r="3.5" fill={accent} />
          <path d="M58 200 L142 200" stroke={gold} strokeWidth="4" />
          <path d="M62 52 L44 96 L58 104 L72 66 Z" fill={main} />
          <path d="M138 52 L156 96 L142 104 L128 66 Z" fill={main} />
          <circle cx="100" cy="38" r="11" fill="#e9c9a4" />
          <path d="M89 36 Q100 24 111 36 Q100 30 89 36Z" fill="#2e2118" />
        </g>
      )}
      {kind === 'nehru' && (
        <g>
          <path d="M66 52 L134 52 L140 214 L60 214 Z" fill="#f6e8c8" />
          <path d="M66 52 L100 52 L100 214 L60 214 Z" fill={main} opacity="0.92" />
          <path d="M134 52 L100 52 L100 214 L140 214 Z" fill={main} opacity="0.92" />
          <path d="M66 52 L134 52 L140 214 L60 214 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M100 52 L100 214" stroke={gold} strokeWidth="2" />
          <circle cx="100" cy="86" r="3.5" fill={gold} />
          <circle cx="100" cy="112" r="3.5" fill={gold} />
          <circle cx="100" cy="138" r="3.5" fill={gold} />
          <path d="M64 200 L136 200" stroke={gold} strokeWidth="3" />
          <circle cx="100" cy="38" r="11" fill="#e9c9a4" />
          <path d="M89 36 Q100 24 111 36 Q100 30 89 36Z" fill="#2e2118" />
        </g>
      )}
      {kind === 'kids' && (
        <g>
          <path d="M72 62 L128 62 L134 168 L66 168 Z" fill={main} />
          <path d="M72 62 L128 62 L134 168 L66 168 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M90 62 L100 72 L110 62" fill="none" stroke={gold} strokeWidth="3" />
          <circle cx="100" cy="92" r="3.5" fill={accent} />
          <circle cx="100" cy="112" r="3.5" fill={accent} />
          <path d="M70 156 L130 156" stroke={gold} strokeWidth="4" />
          <path d="M76 168 L124 168 L120 200 L80 200 Z" fill={accent} opacity="0.85" />
          <circle cx="100" cy="48" r="12" fill="#e9c9a4" />
          <path d="M88 46 Q100 34 112 46 Q100 40 88 46Z" fill="#2e2118" />
        </g>
      )}
      {kind === 'little' && (
        <g>
          <path d="M78 62 L122 62 L118 104 L82 104 Z" fill={main} />
          <path d="M82 104 L118 104 L146 196 L54 196 Z" fill={main} />
          <path d="M82 104 L118 104 L146 196 L54 196 Z" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M62 184 L138 184" stroke={gold} strokeWidth="4" />
          <circle cx="100" cy="82" r="5" fill={accent} />
          <circle cx="88" cy="130" r="3" fill={gold} />
          <circle cx="112" cy="130" r="3" fill={gold} />
          <circle cx="100" cy="150" r="3" fill={gold} />
          <circle cx="100" cy="48" r="12" fill="#e9c9a4" />
          <path d="M88 46 Q100 34 112 46 Q100 40 88 46Z" fill="#2e2118" />
        </g>
      )}
    </svg>
  )
}

function Marigold({ className }: { className?: string }) {
  const flowers = [30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 575]
  const colors = ['#f59e0b', '#ea580c', '#facc15', '#f97316']
  return (
    <svg viewBox="0 0 600 64" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 8 Q300 52 600 8" fill="none" stroke="#2f7d32" strokeWidth="3" />
      {flowers.map((x, i) => {
        const y = 14 + Math.sin((i / (flowers.length - 1)) * Math.PI) * 22
        const c = colors[i % colors.length]
        return (
          <g key={x}>
            <circle cx={x} cy={y} r="11" fill={c} />
            <circle cx={x - 7} cy={y - 4} r="6" fill={c} opacity="0.85" />
            <circle cx={x + 7} cy={y - 4} r="6" fill={c} opacity="0.85" />
            <circle cx={x - 7} cy={y + 5} r="6" fill={c} opacity="0.85" />
            <circle cx={x + 7} cy={y + 5} r="6" fill={c} opacity="0.85" />
            <circle cx={x} cy={y} r="4.5" fill="#b45309" />
          </g>
        )
      })}
    </svg>
  )
}

function Diya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 44" className={className} aria-hidden="true">
      <path className="flame" d="M30 4 Q38 14 30 24 Q22 14 30 4Z" fill="#f59e0b" />
      <path d="M30 10 Q34 16 30 22 Q26 16 30 10Z" fill="#facc15" />
      <path d="M8 26 Q30 20 52 26 L48 38 Q30 42 12 38 Z" fill="#b45309" />
      <ellipse cx="30" cy="38" rx="18" ry="3" fill="#92400e" />
    </svg>
  )
}

/* ---------- App ---------- */

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [bag, setBag] = useState<BagItem[]>(() => loadBag())
  const [bagOpen, setBagOpen] = useState(false)
  const [familyId, setFamilyId] = useState<FamilyId>('sharma')
  const [filter, setFilter] = useState<'all' | Cat>('all')
  const [sizes, setSizes] = useState<Record<string, string>>({})
  const [qtys, setQtys] = useState<Record<string, number>>({})
  const [addedId, setAddedId] = useState<string | null>(null)
  const [setAdded, setSetAdded] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [checkoutError, setCheckoutError] = useState('')
  const [orderNo, setOrderNo] = useState('')
  const [newsEmail, setNewsEmail] = useState('')
  const [newsState, setNewsState] = useState<'idle' | 'error' | 'done'>('idle')

  useEffect(() => {
    try { localStorage.setItem('utsav-festive-shopify-lang', lang) } catch { /* ignore */ }
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  useEffect(() => {
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)) } catch { /* ignore */ }
  }, [bag])

  const family = FAMILIES.find((f) => f.id === familyId) ?? FAMILIES[0]
  const familyTotal = family.items.reduce((s, i) => s + i.price, 0)
  const familySaving = familyTotal - family.bundle
  const bagCount = useMemo(() => bag.reduce((s, i) => s + i.qty, 0), [bag])
  const subtotal = useMemo(() => bag.reduce((s, i) => s + i.price * i.qty, 0), [bag])
  const visibleProducts = PRODUCTS.filter((p) => filter === 'all' || p.cat === filter)

  const sizeFor = (p: Product) => sizes[p.id] ?? (p.kid ? KID_SIZES[0] : ADULT_SIZES[2])
  const qtyFor = (id: string) => qtys[id] ?? 1

  function flashAdded(id: string) {
    setAddedId(id)
    window.setTimeout(() => setAddedId((cur) => (cur === id ? null : cur)), 1800)
  }

  function addProduct(p: Product) {
    const size = sizeFor(p)
    const qty = qtyFor(p.id)
    const key = `product-${p.id}-${size}`
    const label = t(`products.${p.id}.name`)
    setBag((prev) => {
      const ex = prev.find((i) => i.key === key)
      if (ex) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { key, label, detail: size, price: p.price, qty, kind: p.kind, main: p.main, accent: p.accent }]
    })
    flashAdded(p.id)
  }

  function twinLabel(item: TwinItem): string {
    if (item.productRef) return t(`products.${item.productRef}.name`)
    return item.nameKey ? t(`twin.${item.nameKey}`) : ''
  }

  function addFamilySet() {
    // Bundle price split across the three pieces so the bag subtotal equals the bundle price exactly.
    const discounted: number[] = []
    let running = 0
    family.items.forEach((item, idx) => {
      if (idx === family.items.length - 1) discounted.push(family.bundle - running)
      else {
        const d = Math.round((item.price / familyTotal) * family.bundle)
        discounted.push(d)
        running += d
      }
    })
    setBag((prev) => {
      let next = [...prev]
      family.items.forEach((item, idx) => {
        const key = `twin-${family.id}-${item.role}-${item.size}`
        const label = `${family.name} — ${twinLabel(item)}`
        const ex = next.find((i) => i.key === key)
        if (ex) next = next.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        else next = [...next, { key, label, detail: item.size, price: discounted[idx], qty: 1, kind: item.kind, main: item.main, accent: item.accent }]
      })
      return next
    })
    setSetAdded(true)
    window.setTimeout(() => setSetAdded(false), 2000)
  }

  function changeQty(key: string, delta: number) {
    setBag((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(0, i.qty + delta) } : i)).filter((i) => i.qty > 0))
  }
  function removeItem(key: string) {
    setBag((prev) => prev.filter((i) => i.key !== key))
  }

  function placeOrder() {
    if (name.trim().length < 2) { setCheckoutError(t('bag.invalidName')); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setCheckoutError(t('bag.invalidEmail')); return }
    setCheckoutError('')
    setOrderNo(`UTSAV-${Math.floor(100000 + Math.random() * 900000)}`)
    setBag([])
    setName('')
    setEmail('')
  }

  function subscribeNews() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) { setNewsState('error'); return }
    setNewsState('done')
  }

  function goToShop(cat: 'all' | Cat) {
    setFilter(cat)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  const roleLabel = (r: Role) => (r === 'mom' ? t('twin.mom') : r === 'dad' ? t('twin.dad') : t('twin.kid'))

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#fdf6e9] text-[#2b0a12]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#6b1220] text-[#fdf6e9] shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c9a227] text-lg font-bold text-[#6b1220]">उ</span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold tracking-[0.18em]">{t('app.name')}</span>
              <span className="block text-[11px] tracking-wide text-[#e8c85a]">{t('app.tagline')}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#shop" className="hover:text-[#e8c85a]">{t('nav.shop')}</a>
            <a href="#twinning" className="hover:text-[#e8c85a]">{t('nav.twinning')}</a>
            <a href="#collection" className="hover:text-[#e8c85a]">{t('nav.collection')}</a>
            <a href="#story" className="hover:text-[#e8c85a]">{t('nav.story')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1 rounded-full border border-[#c9a227] px-3 py-1.5 text-sm hover:bg-[#8a2436]"
              aria-label="Switch language"
            >
              <Globe size={16} /> {lang === 'en' ? 'العربية' : 'EN'}
            </button>
            <button
              onClick={() => { setBagOpen(true); setOrderNo('') }}
              className="relative flex items-center gap-1.5 rounded-full bg-[#c9a227] px-3.5 py-1.5 text-sm font-semibold text-[#4a0b16] hover:bg-[#e8c85a]"
              aria-label={t('bag.title')}
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">{t('bag.title')}</span>
              {bagCount > 0 && (
                <span className="absolute -top-2 -end-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#f59e0b] text-xs font-bold text-[#2b0a12]">{bagCount}</span>
              )}
            </button>
          </div>
        </div>
        <Marigold className="h-5 w-full opacity-90" />
      </header>

      {/* Hero */}
      <section id="top" className="bg-[#6b1220] text-[#fdf6e9]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
          <div className="fade-up">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c9a227] px-3 py-1 text-xs tracking-[0.2em] text-[#e8c85a]">
              <Sparkle size={14} /> {t('hero.eyebrow')}
            </p>
            <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">
              {t('hero.title1')} <span className="text-[#e8c85a]">{t('hero.title2')}</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#f6e8c8]">{t('hero.sub')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#shop" className="rounded-full bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#2b0a12] hover:bg-[#facc15]">{t('hero.ctaShop')}</a>
              <a href="#twinning" className="rounded-full border border-[#e8c85a] px-6 py-3 text-sm font-semibold text-[#e8c85a] hover:bg-[#8a2436]">{t('hero.ctaTwin')}</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-[#ffffff14] px-2 py-3"><p className="font-display text-2xl font-bold text-[#e8c85a]">3</p><p className="text-xs">{t('hero.statFamilies')}</p></div>
              <div className="rounded-xl bg-[#ffffff14] px-2 py-3"><p className="font-display text-2xl font-bold text-[#e8c85a]">6</p><p className="text-xs">{t('hero.statLooks')}</p></div>
              <div className="rounded-xl bg-[#ffffff14] px-2 py-3"><p className="font-display text-2xl font-bold text-[#e8c85a]">{money(familySaving)}</p><p className="text-xs">{t('hero.statSaving')}</p></div>
            </div>
            <p className="mt-4 text-xs text-[#e8c85a]">{t('hero.note')}</p>
          </div>
          <div className="relative rounded-3xl border border-[#c9a227] bg-[#fdf6e9] p-4 pt-2 shadow-2xl">
            <div className="sway"><Marigold className="h-8 w-full" /></div>
            <div className="flex items-end justify-center gap-1 sm:gap-3">
              <Garment kind="lehenga" main="#6b1220" accent="#c9a227" className="h-56 w-auto sm:h-72" />
              <Garment kind="kurta" main="#f59e0b" accent="#6b1220" className="h-52 w-auto sm:h-64" />
              <Garment kind="little" main="#ea580c" accent="#facc15" className="h-40 w-auto sm:h-52" />
            </div>
            <div className="mt-1 flex items-center justify-center gap-4">
              <Diya className="h-9 w-auto" /><Diya className="h-11 w-auto" /><Diya className="h-9 w-auto" />
            </div>
            <p className="pb-1 text-center text-sm font-semibold text-[#6b1220]">{t('hero.eyebrow')} — {t('twin.themeMaroon')}</p>
          </div>
        </div>
      </section>

      {/* Twinning */}
      <section id="twinning" className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-sm font-semibold tracking-[0.2em] text-[#b45309]"><Users size={18} /> {t('twin.title')}</p>
          <p className="mx-auto mt-2 max-w-2xl text-[#6b4a3a]">{t('twin.sub')}</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {FAMILIES.map((f) => (
            <button
              key={f.id}
              onClick={() => setFamilyId(f.id)}
              className={`rounded-full border-2 px-5 py-2.5 text-sm font-semibold ${familyId === f.id ? 'border-[#6b1220] bg-[#6b1220] text-[#fdf6e9]' : 'border-[#c9a227] bg-white text-[#6b1220] hover:bg-[#fdf0d5]'}`}
            >
              {f.name} · {t(`twin.${f.themeKey}`)}
            </button>
          ))}
        </div>

        <div key={family.id} className="fade-up mt-6 overflow-hidden rounded-3xl border shadow-lg" style={{ borderColor: family.main, background: family.soft }}>
          <div className="px-6 pt-5 pb-0" style={{ background: family.main, color: '#fdf6e9' }}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-bold">{family.name}</h3>
              <span className="rounded-full bg-[#ffffff22] px-3 py-1 text-xs font-semibold">{t(`twin.${family.themeKey}`)}</span>
            </div>
            <p className="mt-1 pb-4 text-sm opacity-90">{t(`twin.${family.descKey}`)}</p>
          </div>
          <Marigold className="h-7 w-full" />
          <div className="grid gap-4 p-5 sm:grid-cols-3">
            {family.items.map((item) => (
              <article key={item.role} className="rounded-2xl border border-[#e8c85a] bg-white p-4 text-center shadow-sm">
                <span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: family.main }}>{roleLabel(item.role)}</span>
                <Garment kind={item.kind} main={item.main} accent={item.accent} className="mx-auto mt-2 h-44 w-auto" />
                <h4 className="font-display text-lg font-bold">{twinLabel(item)}</h4>
                <p className="text-sm text-[#6b4a3a]">{item.size}</p>
                <p className="mt-1 text-lg font-bold" style={{ color: family.main }}>{money(item.price)}</p>
              </article>
            ))}
          </div>
          <div className="flex flex-col items-center gap-3 border-t border-[#e8c85a] bg-white/70 px-5 py-5 text-center sm:flex-row sm:justify-between sm:text-start">
            <div>
              <p className="text-sm text-[#6b4a3a]">{t('twin.total')}: <span className="font-semibold line-through">{money(familyTotal)}</span></p>
              <p className="text-xl font-bold" style={{ color: family.main }}>{t('twin.bundle')}: {money(family.bundle)} <span className="ml-2 rounded-full bg-[#f59e0b] px-2 py-0.5 text-xs font-bold text-[#2b0a12]">{t('twin.youSave')} {money(familySaving)}</span></p>
              <p className="mt-1 text-xs text-[#6b4a3a]">{t('twin.bundleNote')}</p>
            </div>
            <button
              onClick={addFamilySet}
              className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow hover:opacity-90"
              style={{ background: family.main }}
            >
              {setAdded ? <Check size={18} /> : <ShoppingBag size={18} />} {setAdded ? t('twin.addedSet') : t('twin.addSet')}
            </button>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">{t('shop.title')}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[#6b4a3a]">{t('shop.sub')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {(['all', 'women', 'men', 'kids'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === c ? 'bg-[#6b1220] text-white' : 'border border-[#c9a227] text-[#6b1220] hover:bg-[#fdf0d5]'}`}
              >
                {c === 'all' ? t('shop.all') : t(`shop.${c}`)}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((p) => {
              const pSizes = p.kid ? KID_SIZES : ADULT_SIZES
              return (
                <article key={p.id} className="overflow-hidden rounded-3xl border border-[#f0dfae] bg-[#fdf6e9] shadow-sm">
                  <div className="relative bg-gradient-to-b from-[#fdf0d5] to-[#f6e8c8] px-4 pt-3">
                    <span className="absolute start-3 top-3 z-10 rounded-full bg-[#f59e0b] px-2.5 py-1 text-[11px] font-bold text-[#2b0a12]">{t(`products.${p.id}.tag`)}</span>
                    <Garment kind={p.kind} main={p.main} accent={p.accent} className="mx-auto h-56 w-auto" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-bold">{t(`products.${p.id}.name`)}</h3>
                      <p className="text-lg font-bold text-[#6b1220]">{money(p.price)}</p>
                    </div>
                    <p className="mt-1 text-sm text-[#6b4a3a]">{t(`products.${p.id}.desc`)}</p>
                    <p className="mt-3 text-xs font-semibold tracking-wide text-[#6b4a3a]">{t('shop.size')}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {pSizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSizes((prev) => ({ ...prev, [p.id]: s }))}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${sizeFor(p) === s ? 'border-[#6b1220] bg-[#6b1220] text-white' : 'border-[#c9a227] bg-white hover:bg-[#fdf0d5]'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex items-center rounded-full border border-[#c9a227] bg-white">
                        <button onClick={() => setQtys((prev) => ({ ...prev, [p.id]: Math.max(1, qtyFor(p.id) - 1) }))} className="px-2.5 py-2" aria-label="Decrease quantity"><Minus size={14} /></button>
                        <span className="w-6 text-center text-sm font-bold">{qtyFor(p.id)}</span>
                        <button onClick={() => setQtys((prev) => ({ ...prev, [p.id]: Math.min(9, qtyFor(p.id) + 1) }))} className="px-2.5 py-2" aria-label="Increase quantity"><Plus size={14} /></button>
                      </div>
                      <button
                        onClick={() => addProduct(p)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white ${addedId === p.id ? 'bg-[#14532d]' : 'bg-[#6b1220] hover:bg-[#8a2436]'}`}
                      >
                        {addedId === p.id ? <Check size={16} /> : <ShoppingBag size={16} />} {addedId === p.id ? t('shop.added') : t('shop.addToBag')}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Diwali edit */}
      <section id="collection" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">{t('edit.title')}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-[#6b4a3a]">{t('edit.sub')}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { key: 'c1', cat: 'women' as Cat, main: '#6b1220', kind: 'anarkali' as GarmentKind },
            { key: 'c2', cat: 'men' as Cat, main: '#1e3a8a', kind: 'nehru' as GarmentKind },
            { key: 'c3', cat: 'kids' as Cat, main: '#ea580c', kind: 'little' as GarmentKind },
          ].map((c) => (
            <article key={c.key} className="rounded-3xl border border-[#f0dfae] bg-white p-5 text-center shadow-sm">
              <Garment kind={c.kind} main={c.main} accent="#c9a227" className="mx-auto h-44 w-auto" />
              <h3 className="mt-2 font-display text-xl font-bold">{t(`edit.${c.key}Title`)}</h3>
              <p className="mt-1 text-sm text-[#6b4a3a]">{t(`edit.${c.key}Text`)}</p>
              <button onClick={() => goToShop(c.cat)} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#6b1220] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#8a2436]">
                {t('edit.shopThis')} <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      </section>

      <Marigold className="mx-auto h-8 w-full max-w-3xl" />

      {/* Story */}
      <section id="story" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">{t('story.title')}</h2>
            <p className="mt-2 text-[#6b4a3a]">{t('story.sub')}</p>
            <p className="mt-4 leading-relaxed">{t('story.p1')}</p>
            <p className="mt-3 leading-relaxed">{t('story.p2')}</p>
          </div>
          <div className="space-y-4">
            {[
              { icon: <Sparkle size={22} />, k: 's1' },
              { icon: <Users size={22} />, k: 's2' },
              { icon: <Heart size={22} />, k: 's3' },
            ].map((s) => (
              <div key={s.k} className="flex gap-4 rounded-2xl border border-[#f0dfae] bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fdf0d5] text-[#b45309]">{s.icon}</span>
                <div>
                  <h3 className="font-display text-lg font-bold">{t(`story.${s.k}Title`)}</h3>
                  <p className="text-sm text-[#6b4a3a]">{t(`story.${s.k}Text`)}</p>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-center gap-3 rounded-2xl bg-[#6b1220] p-4 text-[#fdf6e9]">
              <Sun size={22} className="text-[#e8c85a]" />
              <Diya className="h-9 w-auto" />
              <p className="text-sm font-semibold">{t('hero.eyebrow')} — {t('app.tagline')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#4a0b16] text-[#fdf6e9]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl font-bold tracking-[0.18em]">{t('app.name')}</p>
            <p className="mt-1 text-sm text-[#e8c85a]">{t('app.tagline')}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#f6e8c8]">{t('footer.newsletterText')}</p>
            <p className="mt-4 text-xs text-[#e8c85a]">{t('footer.demoNote')}</p>
            <p className="mt-2 text-xs opacity-70">© {new Date().getFullYear()} {t('footer.rights')}</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">{t('footer.newsletter')}</h3>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={newsEmail}
                onChange={(e) => { setNewsEmail(e.target.value); setNewsState('idle') }}
                placeholder={t('footer.placeholder')}
                className="flex-1 rounded-full border border-[#c9a227] bg-white px-4 py-2.5 text-sm text-[#2b0a12] outline-none"
                aria-label={t('footer.newsletter')}
              />
              <button onClick={subscribeNews} className="rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#2b0a12] hover:bg-[#facc15]">{t('footer.subscribe')}</button>
            </div>
            {newsState === 'error' && <p className="mt-2 text-sm text-[#fca5a5]">{t('footer.invalid')}</p>}
            {newsState === 'done' && <p className="pop-in mt-2 flex items-center gap-1.5 text-sm text-[#86efac]"><Check size={16} /> {t('footer.success')}</p>}
          </div>
        </div>
      </footer>

      {/* Bag drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setBagOpen(false)}>
          <aside className="flex h-full w-full max-w-md flex-col bg-[#fdf6e9] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#e8c85a] bg-[#6b1220] px-5 py-4 text-white">
              <h2 className="font-display text-xl font-bold">{t('bag.title')} ({bagCount})</h2>
              <button onClick={() => setBagOpen(false)} className="rounded-full p-1.5 hover:bg-[#8a2436]" aria-label={t('common.close')}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {orderNo ? (
                <div className="pop-in rounded-2xl border border-[#86efac] bg-[#e6f5ea] p-5 text-center">
                  <Check size={36} className="mx-auto text-[#14532d]" />
                  <h3 className="mt-2 font-display text-xl font-bold">{t('bag.orderPlaced')}</h3>
                  <p className="mt-1 text-sm text-[#6b4a3a]">{t('bag.orderThanks')}</p>
                  <p className="mt-3 text-sm font-bold">{t('bag.orderNumber')}: {orderNo}</p>
                  <button onClick={() => { setBagOpen(false); setOrderNo('') }} className="mt-4 rounded-full bg-[#6b1220] px-5 py-2.5 text-sm font-bold text-white">{t('bag.continueShopping')}</button>
                </div>
              ) : bag.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag size={40} className="mx-auto text-[#c9a227]" />
                  <p className="mt-3 font-semibold">{t('bag.empty')}</p>
                  <p className="mt-1 text-sm text-[#6b4a3a]">{t('bag.emptyHint')}</p>
                  <button onClick={() => setBagOpen(false)} className="mt-4 rounded-full bg-[#6b1220] px-5 py-2.5 text-sm font-bold text-white">{t('bag.continueShopping')}</button>
                </div>
              ) : (
                <>
                  <ul className="space-y-3">
                    {bag.map((item) => (
                      <li key={item.key} className="flex gap-3 rounded-2xl border border-[#f0dfae] bg-white p-3">
                        <span className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#fdf0d5]">
                          <Garment kind={item.kind} main={item.main} accent={item.accent} className="h-20 w-auto" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold leading-snug">{item.label}</p>
                          <p className="text-xs text-[#6b4a3a]">{item.detail} · {money(item.price)}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex items-center rounded-full border border-[#c9a227]">
                              <button onClick={() => changeQty(item.key, -1)} className="px-2 py-1" aria-label="Decrease quantity"><Minus size={13} /></button>
                              <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                              <button onClick={() => changeQty(item.key, 1)} className="px-2 py-1" aria-label="Increase quantity"><Plus size={13} /></button>
                            </div>
                            <button onClick={() => removeItem(item.key)} className="flex items-center gap-1 text-xs font-semibold text-[#b91c1c]" aria-label={t('bag.remove')}><Trash size={14} /> {t('bag.remove')}</button>
                          </div>
                        </div>
                        <p className="text-sm font-bold">{money(item.price * item.qty)}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 border-t border-[#e8c85a] pt-4">
                    <p className="flex justify-between text-lg font-bold"><span>{t('bag.subtotal')}</span><span>{money(subtotal)}</span></p>
                    <p className="mt-1 text-xs text-[#6b4a3a]">{t('bag.demoNote')}</p>
                    <label className="mt-4 block text-sm font-semibold">{t('bag.name')}
                      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('bag.namePlaceholder')} className="mt-1 w-full rounded-xl border border-[#c9a227] bg-white px-3 py-2.5 text-sm outline-none" />
                    </label>
                    <label className="mt-3 block text-sm font-semibold">{t('bag.email')}
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('bag.emailPlaceholder')} className="mt-1 w-full rounded-xl border border-[#c9a227] bg-white px-3 py-2.5 text-sm outline-none" />
                    </label>
                    {checkoutError && <p className="mt-2 text-sm font-semibold text-[#b91c1c]">{checkoutError}</p>}
                    <button onClick={placeOrder} className="mt-4 w-full rounded-full bg-[#6b1220] py-3 text-sm font-bold text-white hover:bg-[#8a2436]">{t('bag.placeOrder')}</button>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
