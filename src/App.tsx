import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Camera, Check, ChevronDown, Menu, Search, SlidersHorizontal, Star, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brands, categories, collections, gallery, products, showroom, testimonials } from './data/catalog'
import type { Product } from './data/catalog'

gsap.registerPlugin(ScrollTrigger)
const TileScene = lazy(() => import('./components/TileScene'))
const navItems = [['Home', '/'], ['Collections', '/#collections'], ['Categories', '/#categories'], ['Brands', '/brands'], ['About Us', '/about'], ['Contact', '/contact']]
const money = (value: number) => `₹${value}`
const productSearchText = (product: Product) => [
  product.name, product.sku, product.brand, product.category, product.size,
  product.finish, product.material, product.colour,
  ...product.categoryIds.map(id => categories.find(category => category.slug === id)?.name || id),
].join(' ').toLowerCase()
const defaultShareImage = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=630&q=88'

const setPageMeta = (title: string, description: string, image?: string) => {
  document.title = title
  const setMeta = (selector: string, attribute: 'name' | 'property', value: string, content: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(`${selector}[${attribute}="${value}"]`)
    if (!element) {
      element = document.createElement('meta')
      element.setAttribute(attribute, value)
      document.head.appendChild(element)
    }
    element.setAttribute('content', content)
  }
  setMeta('meta', 'name', 'description', description)
  setMeta('meta', 'property', 'og:title', title)
  setMeta('meta', 'property', 'og:description', description)
  setMeta('meta', 'name', 'twitter:title', title)
  setMeta('meta', 'name', 'twitter:description', description)
  const shareImage = image || defaultShareImage
  setMeta('meta', 'property', 'og:image', shareImage)
  setMeta('meta', 'name', 'twitter:image', shareImage)
}

export default function App() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    const path = location.pathname
    if (path === '/') {
      setPageMeta(
        'KAILAS CERAMIX — Premium Tiles & Sanitarywares',
        'Discover premium tiles and sanitaryware at KAILAS CERAMIX, 1/696 Chennai Banagalore National Highway, Arapakkam, Tamil Nadu.',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=630&q=88',
      )
    } else if (path === '/products') {
      setPageMeta('Tile & Ceramic Catalogue | KAILAS CERAMIX', 'Browse premium tile and ceramic surfaces by brand, size, finish and category.')
    } else if (path.startsWith('/products/')) {
      const product = products.find(item => item.slug === decodeURIComponent(path.split('/').pop() || ''))
      setPageMeta(
        product ? `${product.name} | KAILAS CERAMIX` : 'Product Details | KAILAS CERAMIX',
        product ? `${product.name} by ${product.brand}. ${product.finish} finish, ${product.size}, in ${product.colour}. Explore it at KAILAS CERAMIX, Arapakkam.` : 'Explore premium tile specifications and request an enquiry.',
        product?.images[0],
      )
    } else if (path.startsWith('/collections/')) {
      const slug = path.split('/').pop() || ''
      const category = categories.find(item => item.slug === slug)
      setPageMeta(
        category ? `${category.name} | KAILAS CERAMIX` : 'Collections | KAILAS CERAMIX',
        category ? `Explore ${category.name.toLowerCase()} from KAILAS CERAMIX. ${category.detail}` : 'Explore premium tile and surface collections.',
        category?.image,
      )
    } else if (path === '/brands') {
      setPageMeta('Tile Brands | KAILAS CERAMIX', 'Explore tile brands available through KAILAS CERAMIX.')
    } else if (path.startsWith('/brands/')) {
      const brandName = decodeURIComponent(path.split('/').pop() || '')
      const brand = brands.find(item => item.name.toLowerCase() === brandName.toLowerCase())
      setPageMeta(
        brand ? `${brand.name} Tiles | KAILAS CERAMIX` : 'Brand Collection | KAILAS CERAMIX',
        brand ? `Explore sample ${brand.name} tile designs and surface collections with KAILAS CERAMIX.` : 'Explore premium tile brands and collections.',
      )
    } else if (path === '/about') {
      setPageMeta('About KAILAS CERAMIX', 'Discover our approach to premium tiles, sanitaryware and thoughtfully considered spaces.')
    } else if (path === '/contact') {
      setPageMeta('Visit KAILAS CERAMIX', 'Get directions, showroom hours and contact information for KAILAS CERAMIX in Arapakkam, Tamil Nadu.')
    } else {
      setPageMeta('Page Not Found | KAILAS CERAMIX', 'Explore premium tiles and sanitaryware at KAILAS CERAMIX.')
    }
  }, [location.pathname])
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' }))
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(element => {
        gsap.fromTo(element, { y: 25, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        })
      })
      if (document.querySelector('.hero-image')) {
        gsap.fromTo('.hero-image', { clipPath: 'inset(4% 2% 4%)', scale: 1.035 }, {
          clipPath: 'inset(0% 0% 0%)', scale: 1, duration: 1.2, ease: 'power2.out',
        })
        gsap.to('.hero-image', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        })
      }
    })
    return () => ctx.revert()
  }, [location.pathname, location.hash, reducedMotion])
  return (
    <>
      <Header />
      <main>
        <motion.div key={location.pathname} className="route-transition" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetails />} />
            <Route path="/collections/:categorySlug" element={<CategoryCollectionPage />} />
            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/brands/:brand" element={<BrandDetails />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </main>
      <Footer />
      <a className="whatsapp-float" href={`https://wa.me/${showroom.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat with the showroom on WhatsApp"><span>↗</span></a>
    </>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  useEffect(() => { setMenuOpen(false) }, [location.pathname, location.hash])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <>
      <header className={`site-header ${scrolled || location.pathname !== '/' ? 'is-solid' : ''}`}>
        <Link to="/" className="brand-lockup" aria-label="KAILAS CERAMIX home"><span className="brand-mark">K</span><span>KAILAS<span className="brand-period"> CERAMIX</span></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <NavLink key={label} to={href} end={href === '/'} className={({ isActive }) => isActive && href !== '/#collections' ? 'nav-active' : ''}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <button type="button" className="header-search" aria-label="Search products" onClick={() => setSearchOpen(true)}><Search size={17} strokeWidth={1.6} /></button>
          <Link className="button button-dark header-cta" to="/contact">Get a quote <ArrowUpRight size={14} /></Link>
          <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
          {navItems.map(([label, href], i) => <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}><NavLink to={href}>{label}<ArrowUpRight size={17} /></NavLink></motion.div>)}
          <p>Considered surfaces for the spaces you call home.</p>
        </motion.nav>}
      </AnimatePresence>
      <AnimatePresence>{searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}</AnimatePresence>
    </>
  )
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products.slice(0, 3)
    return products.filter(product => productSearchText(product).includes(term)).slice(0, 5)
  }, [query])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onClose()
    navigate(`/products?search=${encodeURIComponent(query.trim())}`)
  }
  return <motion.div className="search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <motion.section className="search-panel" role="dialog" aria-modal="true" aria-label="Search products" initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: .25 }}>
      <button className="search-close" onClick={onClose} aria-label="Close search"><X size={20} /></button>
      <p className="eyebrow">A good place to begin</p>
      <form className="search-form" onSubmit={submit}><Search size={20} /><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a surface, code, size or brand" aria-label="Search by name, code, brand, category or size" /><button type="submit" aria-label="View all search results"><ArrowRight size={18} /></button></form>
      <div className="search-suggestions"><span>{query ? `${results.length} suggestions` : 'Popular surfaces'}</span>{results.length ? results.map(product => <Link key={product.id} to={`/products/${product.slug}`} onClick={onClose}><img src={product.images[0]} alt="" /><span><b>{product.name}</b><small>{product.brand} · {product.sku} · {product.size}</small></span><ArrowUpRight size={15} /></Link>) : <p>No matching surfaces yet. Try another name, brand or size.</p>}</div>
      <div className="search-category-links"><span>Explore by category</span>{categories.slice(0, 4).map(category => <Link key={category.slug} to={`/collections/${category.slug}`} onClick={onClose}>{category.name}<ArrowUpRight size={12} /></Link>)}</div>
    </motion.section>
  </motion.div>
}

function Home() {
  const [show3d, setShow3d] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)')
    const update = () => setShow3d(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return (
    <>
      <section className="hero">
        <picture className="hero-picture"><source media="(max-width: 760px)" srcSet="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" /><img className="hero-image" src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=88" alt="Sunlit living room with warm stone flooring and calm architectural details" fetchPriority="high" /></picture>
        <div className="hero-wash" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> A considered world of surfaces</div>
          <h1>Redefine your<br />spaces with<br /><em>timeless surfaces.</em></h1>
          <p>Discover exceptional tiles and surfaces designed to bring elegance, character, and lasting beauty to every space.</p>
          <div className="hero-buttons"><Link to="/#categories" className="button button-dark">Explore collections <ArrowUpRight size={15} /></Link><Link to="/contact" className="text-link">Visit our showroom <ArrowRight size={15} /></Link></div>
        </div>
        <div className={`hero-3d ${show3d ? 'is-live' : ''}`}>{show3d ? <Suspense fallback={<div className="scene-fallback" />}><TileScene /></Suspense> : <div className="scene-fallback" />}<span>Material study 01 — limestone</span></div>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>04</span></div>
        <a className="scroll-cue" href="#categories"><span>Scroll to discover</span><ArrowDown size={14} /></a>
      </section>
      <section className="categories-section section-pad" id="categories">
        <div className="section-heading reveal"><div><p className="eyebrow">Begin with the room</p><h2 className="display">Explore our <em>collections.</em></h2><p className="section-intro">Find the perfect surface for every corner of your space.</p></div><span className="category-total">12 EDITED DIRECTIONS</span></div>
        <div className="category-grid">{categories.map((category, i) => <Link to={`/collections/${category.slug}`} className={`category-tile category-${i} reveal`} key={category.slug}><img src={category.image} alt={`${category.name} interior inspiration`} loading="lazy" /><span className="tile-number">{String(i + 1).padStart(2, '0')}</span><div className="category-caption"><div><h3>{category.name}</h3><span>{category.detail}</span></div><span className="category-explore">Explore collection <ArrowUpRight size={15} /></span></div></Link>)}</div>
      </section>
      <section className="collections-section section-pad" id="collections">
        <div className="section-heading reveal"><div><p className="eyebrow">Curated, not complicated</p><h2 className="display">Collections with a <em>point of view.</em></h2></div><p className="heading-note">Distinctive materials, brought together to make finding your kind of beautiful feel effortless.</p></div>
        <div className="collection-grid">{collections.map((collection, i) => <Link to={`/products?collection=${encodeURIComponent(collection.title)}`} className={`collection-card reveal collection-${i}`} key={collection.title}><div className="collection-image"><img src={collection.image} alt={`${collection.title} tile collection`} loading="lazy" /><span className="collection-count">{collection.count}</span></div><div className="collection-meta"><div><h3>{collection.title}</h3><p>{collection.description}</p></div><span className="round-arrow"><ArrowUpRight size={16} /></span></div></Link>)}</div>
      </section>
      <section className="brands-strip section-pad">
        <div className="brands-intro reveal"><p className="eyebrow">Good company</p><h2 className="display">Brands we<br /><em>admire.</em></h2><p>Explore the showroom’s sample brand directory. Confirm current representation and availability directly with KAILAS CERAMIX.</p><Link to="/brands" className="underlined-link">Meet the brands <ArrowUpRight size={14} /></Link></div>
        <div className="brand-wordmarks reveal">{brands.map((brand, i) => <Link to={`/brands/${encodeURIComponent(brand.name)}`} key={brand.name} className={`brand-logo-cell brand-logo-${i} ${'logoTone' in brand && brand.logoTone === 'light' ? 'brand-logo-light' : ''}`} aria-label={`View ${brand.name} brand details`} title={brand.name}><img src={brand.logo} alt={`${brand.name} logo`} loading="lazy" decoding="async" /><span className="brand-logo-arrow"><ArrowUpRight size={14} /></span></Link>)}</div>
      </section>
      <section className="inspiration-section section-pad">
        <div className="section-heading reveal"><div><p className="eyebrow">The art of everyday</p><h2 className="display">Find inspiration for<br />your next <em>space.</em></h2></div><p className="heading-note">From the first cup of coffee to the last light of day — spaces that feel like somewhere to be.</p></div>
        <div className="inspiration-grid">{gallery.map((item, i) => <Link className={`inspiration-tile inspiration-${i} reveal`} key={item.kind} to="/products"><img src={item.image} alt={item.title} loading="lazy" /><span>{item.kind} <ArrowUpRight size={14} /></span></Link>)}</div>
      </section>
      <section className="reasons-section section-pad"><div className="reasons-image reveal"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1300&q=85" alt="Warm neutral interior with stone surfaces" loading="lazy" /><span className="image-caption">A softer kind of permanence</span></div><div className="reasons-copy reveal"><p className="eyebrow">The KAILAS feeling</p><h2 className="display">Good things,<br />from the <em>ground up.</em></h2><p>Choosing a surface is personal. We make the process feel simple, unhurried and full of possibility — with thoughtful guidance at every step.</p><div className="reason-list">{['A thoughtfully edited selection', 'Guidance without the guesswork', 'Options for every room and rhythm', 'Quality that feels good for years'].map((reason, i) => <div key={reason}><span>0{i + 1}</span>{reason}<Check size={14} /></div>)}</div></div></section>
      <ShowroomBlock />
      <section className="testimonials-section section-pad"><p className="eyebrow reveal">Kind words</p><h2 className="display reveal">A good feeling,<br /><em>shared.</em></h2><div className="testimonial-grid">{testimonials.map(item => <article className="testimonial reveal" key={item.name}><div className="stars">{[1, 2, 3, 4, 5].map(n => <Star key={n} size={13} fill="currentColor" />)}</div><blockquote>“{item.quote}”</blockquote><div className="testimonial-person"><span>{item.name}</span><span>{item.role}</span></div></article>)}</div><p className="demo-note">Sample testimonials for layout demonstration; replace with verified customer reviews.</p></section>
      <FinalCta />
    </>
  )
}

function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return <article className="product-card reveal" style={{ transitionDelay: `${Math.min(index, 5) * 55}ms` }}><Link to={`/products/${product.slug}`} className="product-image"><img src={product.images[0]} alt={product.name} loading="lazy" /><span className="product-tag">{product.category}</span><span className="product-card-arrow"><ArrowUpRight size={17} /></span></Link><div className="product-info"><div><p>{product.brand} <span>·</span> {product.size}</p><Link to={`/products/${product.slug}`}><h3>{product.name}</h3></Link></div>{product.pricePerSqFt != null && <span className="product-price">{money(product.pricePerSqFt)}<small> / sq. ft.</small></span>}</div><div className="product-footer"><span>{product.finish} finish</span><Link to={`/products/${product.slug}`}>View details <ArrowRight size={13} /></Link></div></article>
}

function ProductsPage() {
  return <><PageHero eyebrow="A considered catalogue" title={<>Find your<br /><em>surface.</em></>} description="Browse a small, thoughtful edit of tile designs. Search by name, brand, category, size or product code." image="photo-1600607687939-ce8a6c25118c" /><ProductBrowser /></>
}

function CategoryCollectionPage() {
  const { categorySlug = '' } = useParams()
  const category = categories.find(item => item.slug === categorySlug)
  useEffect(() => {
    if (!category) return
    document.title = `${category.name} | KAILAS CERAMIX`
    return () => { document.title = 'KAILAS CERAMIX — Premium Tiles & Sanitarywares' }
  }, [category])
  if (!category) return <NotFound />
  const categoryProducts = products.filter(product => product.categoryIds.includes(category.slug))
  return <>
    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><a href="/#categories">Categories</a><span>/</span><span>{category.name}</span></div>
    <PageHero eyebrow="Explore the collection" title={<>{category.name.split(' ').slice(0, -1).join(' ')}<br /><em>{category.name.split(' ').slice(-1)}</em></>} description={category.detail} image={category.image} imageAlt={`${category.name} tile collection inspiration`} />
    <section className="collection-intro section-pad"><p className="eyebrow">A considered edit · {categoryProducts.length} sample designs</p><h2 className="display">A feeling for<br />every <em>surface.</em></h2><p>Explore materials and finishes selected to help you imagine how this collection might live in your space.</p></section>
    <ProductBrowser categorySlug={category.slug} initialProducts={categoryProducts} />
  </>
}

function ProductBrowser({ categorySlug, initialProducts }: { categorySlug?: string; initialProducts?: Product[] }) {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const searchParam = params.get('search') || ''
  const brandParam = params.get('brand') || ''
  const [query, setQuery] = useState(params.get('search') || '')
  const [brand, setBrand] = useState(params.get('brand') || '')
  const [finish, setFinish] = useState('')
  const [size, setSize] = useState('')
  const [colour, setColour] = useState('')
  const [material, setMaterial] = useState('')
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(250)
  const [drawer, setDrawer] = useState(false)
  const sourceProducts = initialProducts || products
  const collectionTitle = params.get('collection') || ''
  const categoryTitle = categories.find(item => item.slug === categorySlug)?.name
  useEffect(() => { setQuery(searchParam); setBrand(brandParam) }, [searchParam, brandParam])
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const result = sourceProducts.filter(product =>
      (!term || productSearchText(product).includes(term)) &&
      (!brand || product.brand === brand) &&
      (!categorySlug || product.categoryIds.includes(categorySlug)) &&
      (!collectionTitle || product.collection === collectionTitle) &&
      (!finish || product.finish === finish) && (!size || product.size === size) &&
      (!colour || product.colour === colour) && (!material || product.material === material) &&
      (product.pricePerSqFt == null || product.pricePerSqFt <= maxPrice),
    )
    if (sort === 'low') result.sort((a, b) => (a.pricePerSqFt ?? Infinity) - (b.pricePerSqFt ?? Infinity))
    if (sort === 'high') result.sort((a, b) => (b.pricePerSqFt ?? -Infinity) - (a.pricePerSqFt ?? -Infinity))
    if (sort === 'newest') result.reverse()
    if (sort === 'popular' || sort === 'featured') result.sort((a, b) => Number(b.featured) - Number(a.featured))
    return result
  }, [sourceProducts, query, brand, categorySlug, collectionTitle, finish, size, colour, material, maxPrice, sort])
  const clear = () => {
    setQuery(''); setBrand(''); setFinish(''); setSize(''); setColour(''); setMaterial(''); setMaxPrice(250); setSort('featured')
    setParams({})
  }
  const filterContent = <>
    <div className="filter-title"><span>Refine your search</span><button onClick={clear}>Clear all</button></div>
    <label className="filter-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search surfaces" /></label>
    {!categorySlug && <FilterSelect label="Category" value="" onChange={value => { const selected = categories.find(category => category.name === value); if (selected) navigate(`/collections/${selected.slug}`) }} options={categories.map(category => category.name)} />}
    <FilterSelect label="Brand" value={brand} onChange={setBrand} options={brands.map(item => item.name)} />
    <FilterSelect label="Size" value={size} onChange={setSize} options={[...new Set(sourceProducts.map(product => product.size))]} />
    <FilterSelect label="Colour" value={colour} onChange={setColour} options={[...new Set(sourceProducts.map(product => product.colour))]} />
    <FilterSelect label="Material" value={material} onChange={setMaterial} options={[...new Set(sourceProducts.map(product => product.material))]} />
    <FilterSelect label="Finish" value={finish} onChange={setFinish} options={[...new Set(sourceProducts.map(product => product.finish))]} />
    <label className="price-filter"><span>Up to <b>₹{maxPrice} / sq. ft.</b></span><input type="range" min="100" max="250" step="5" value={maxPrice} onChange={event => setMaxPrice(Number(event.target.value))} /></label>
  </>
  return <section className="catalogue section-pad">
    <div className="catalogue-top"><div><p className="eyebrow">{categoryTitle || collectionTitle || 'The surfaces edit'} <span>({filtered.length})</span></p>{(query || brand || collectionTitle) && <div className="active-search">{query && <>Search: “{query}”</>}{brand && <> · {brand}</>}{collectionTitle && <> · {collectionTitle}</>}</div>}</div><div className="catalogue-controls"><button className="mobile-filter-trigger" onClick={() => setDrawer(true)}><SlidersHorizontal size={15} /> Refine</button><label className="sort-select">Sort <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="newest">New arrivals</option><option value="popular">Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14} /></label></div></div>
    <div className="catalogue-layout"><aside className="filter-panel">{filterContent}</aside><div className="catalogue-results">{filtered.length ? <div className="product-grid">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="empty-state"><p className="eyebrow">Nothing in this edit just yet</p><h3>Let’s try a different direction.</h3><p>Adjust your search or filters to discover another surface.</p><button className="button button-dark" onClick={clear}>Clear filters <ArrowRight size={14} /></button></div>}</div></div>
    <p className="demo-note">Product names, prices and specifications shown are illustrative demo data. Contact KAILAS CERAMIX to confirm current products and prices.</p>
    <AnimatePresence>{drawer && <><motion.button className="drawer-scrim" onClick={() => setDrawer(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label="Close filters" /><motion.aside className="mobile-filter-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}><button className="drawer-close" onClick={() => setDrawer(false)} aria-label="Close filters"><X size={18} /></button>{filterContent}<button className="button button-dark drawer-done" onClick={() => setDrawer(false)}>Show {filtered.length} surfaces <ArrowRight size={15} /></button></motion.aside></>}</AnimatePresence>
  </section>
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  const plural = label === 'Category' ? 'categories' : label === 'Finish' ? 'finishes' : `${label.toLowerCase()}s`
  return <label className="filter-select"><span>{label}</span><select value={value} onChange={e => onChange(e.target.value)}><option value="">All {plural}</option>{options.map(option => <option key={option} value={option}>{option}</option>)}</select><ChevronDown size={14} /></label>
}

function ProductDetails() {
  const { slug = '' } = useParams()
  const product = products.find(p => p.slug === slug)
  const [active, setActive] = useState(0)
  if (!product) return <NotFound />
  const related = products
    .filter(p => p.id !== product.id && (p.collection === product.collection || p.categoryIds.some(categoryId => product.categoryIds.includes(categoryId))))
    .slice(0, 3)
  return <><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/products">Surfaces</Link><span>/</span><span>{product.name}</span></div><section className="product-detail section-pad"><div className="detail-gallery"><div className="detail-main-image"><img src={product.images[active]} alt={product.name} /></div><div className="detail-thumbnails">{product.images.map((img, i) => <button key={img + i} onClick={() => setActive(i)} className={active === i ? 'selected' : ''} aria-label={`View image ${i + 1}`}><img src={img} alt="" /></button>)}</div><div className="detail-image-caption">Material study · {product.finish} finish</div></div><div className="detail-copy"><p className="eyebrow">{product.brand} <span>·</span> {product.category}</p><h1 className="display">{product.name}</h1><p className="detail-description">{product.description}</p>{product.pricePerSqFt != null && <p className="detail-price">{money(product.pricePerSqFt)} <span>/ sq. ft.</span></p>}<p className="demo-note">Illustrative demo details; confirm product, pricing and availability with the showroom.</p><div className="spec-chips"><span>{product.size}</span><span>{product.finish}</span><span>{product.colour}</span></div><div className="availability"><i /> {product.availability} <span>· demo data</span></div><div className="detail-cta"><Link to="/contact" state={{ product: product.name }} className="button button-dark">Enquire about this product <ArrowUpRight size={15} /></Link><Link to="/contact" state={{ product: product.name }} className="button button-outline">Request a quote</Link><a className="button button-outline" href={`https://wa.me/${showroom.whatsapp}?text=${encodeURIComponent(`Hello, I'm interested in ${product.name}.`)}`} target="_blank" rel="noreferrer">WhatsApp us</a></div><div className="spec-table"><p className="eyebrow">Details & specifications</p>{[['Product code', product.sku], ['Material', product.material], ['Size', product.size], ['Thickness', product.thickness], ['Surface finish', product.finish], ['Colour', product.colour], ['Application', product.application], ...product.specifications.map(s => [s.label, s.value])].map(([label, value]) => <div key={label}><span>{label}</span><span>{value}</span></div>)}</div></div></section><section className="related-section section-pad"><div className="section-heading"><div><p className="eyebrow">You might also like</p><h2 className="display">More to <em>explore.</em></h2></div><Link to="/products" className="underlined-link">All surfaces <ArrowRight size={14} /></Link></div><div className="product-grid">{related.map((item, i) => <ProductCard key={item.id} product={item} index={i} />)}</div></section><FinalCta /></>
}

function BrandsPage() {
  return <><PageHero eyebrow="A thoughtful directory" title={<>Good company,<br /><em>good materials.</em></>} description="Explore the tile brands listed in our sample directory. Contact KAILAS CERAMIX to confirm current representation and availability." image="photo-1600566753086-00f18fb6b3ea" /><section className="brand-directory section-pad"><div className="directory-intro"><p className="eyebrow">The directory <span>— {brands.length} names</span></p><p className="directory-disclaimer">Sample brand listings; confirm current representation and availability with the showroom.</p></div><div className="brand-list">{brands.map((brand, i) => <Link className="brand-row reveal" key={brand.name} to={`/brands/${encodeURIComponent(brand.name)}`}><span className="brand-row-index">{String(i + 1).padStart(2, '0')}</span><span className="brand-row-name">{brand.name}</span><span className="brand-row-description">{brand.description}</span><span className="brand-row-count">{products.filter(product => product.brand === brand.name).length} sample designs</span><ArrowUpRight size={18} /></Link>)}</div></section><FinalCta /></>
}

function BrandDetails() {
  const { brand = '' } = useParams()
  const current = brands.find(b => b.name.toLowerCase() === decodeURIComponent(brand).toLowerCase())
  if (!current) return <NotFound />
  const brandProducts = products.filter(p => p.brand === current.name)
  return <><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/brands">Brands</Link><span>/</span><span>{current.name}</span></div><section className="brand-detail-hero section-pad"><p className="eyebrow">Brand directory · sample listing</p><h1 className="display">{current.name}<em>.</em></h1><p>{current.description} Confirm brand representation and current products directly with the showroom.</p><span className="brand-detail-count">{brandProducts.length} sample designs in this catalogue</span></section><section className="section-pad"><div className="section-heading"><div><p className="eyebrow">A few to explore</p><h2 className="display">From the <em>edit.</em></h2></div><Link to={`/products?brand=${encodeURIComponent(current.name)}`} className="underlined-link">Browse all {current.name} <ArrowRight size={14} /></Link></div>{brandProducts.length ? <div className="product-grid">{brandProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div> : <div className="empty-state"><p className="eyebrow">Not in this sample catalogue</p><h3>No designs listed here just yet.</h3><p>Contact the showroom to check current products from {current.name}.</p><Link to="/contact" className="button button-dark">Talk to us <ArrowRight size={14} /></Link></div>}</section><FinalCta /></>
}

function AboutPage() {
  return <><PageHero eyebrow="A little about us" title={<>Home starts<br />with how it <em>feels.</em></>} description="We believe thoughtful materials can make ordinary moments feel quietly extraordinary." image="photo-1600607687939-ce8a6c25118c" /><section className="about-story section-pad"><div className="about-story-aside"><p className="eyebrow">Our story</p><span>01 — The beginning</span></div><div><h2 className="display">A space to find<br />your kind of <em>beautiful.</em></h2><p>KAILAS CERAMIX is imagined as a place where premium tiles, sanitaryware and everyday design come together. Explore a considered collection of surfaces and find helpful guidance for homes, bathrooms and commercial spaces.</p></div></section><section className="about-image-band"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=85" alt="An inviting neutral interior" loading="lazy" /><span>Thoughtful surfaces. Spaces to call your own.</span></section><section className="values-section section-pad"><p className="eyebrow">What matters to us</p><div className="values-grid">{[['01', 'A considered edit', 'Less noise, more of what feels right. We bring together materials with a point of view.'], ['02', 'Good guidance', 'Choosing a surface is a big little decision. Our job is to make it feel clear.'], ['03', 'Made for living', 'Beautiful should work hard, too. We look for quality, versatility and lasting character.']].map(([num, title, copy]) => <article className="value-card reveal" key={num}><span>{num}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section><section className="about-range section-pad"><div><p className="eyebrow">The range</p><h2 className="display">Something for<br />every <em>room.</em></h2></div><p>Explore a sample selection across floor and wall tiles, stone and marble looks, ceramic, wood-inspired surfaces and sanitaryware. Our collection, brands and pricing are demo content until confirmed by the showroom.</p><Link to="/products" className="button button-dark">Explore surfaces <ArrowRight size={14} /></Link></section><ShowroomBlock /><FinalCta /></>
}

function ContactPage() {
  const location = useLocation()
  const selectedProduct = (location.state as { product?: string } | null)?.product || ''
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true) }
  return <><PageHero eyebrow="We’d love to hear from you" title={<>Let’s talk<br /><em>materials.</em></>} description="Tell us what you’re dreaming up. We’ll help you find a starting point." image="photo-1600566753190-17f0baa2a6c3" /><section className="contact-section section-pad"><div className="contact-details"><p className="eyebrow">Come say hello</p><h2 className="display">A good place<br />to <em>begin.</em></h2><p>Visit KAILAS CERAMIX for premium tiles and sanitaryware in Arapakkam.</p><div className="contact-item"><span>Visit</span><p>{showroom.address}</p></div><div className="contact-item"><span>Call</span><a href="tel:+919876543210">{showroom.phone}</a></div><div className="contact-item"><span>Email</span><a href={`mailto:${showroom.email}`}>{showroom.email}</a></div><div className="contact-item"><span>Hours</span><p>{showroom.hours}</p></div><a className="underlined-link" href={`https://wa.me/${showroom.whatsapp}`} target="_blank" rel="noreferrer">Or have a WhatsApp chat <ArrowUpRight size={14} /></a></div><form className="contact-form" onSubmit={handleSubmit}><p className="eyebrow">A note to our team</p>{sent ? <div className="form-success"><span><Check size={18} /></span><h3>Thanks, {name || 'there'}.</h3><p>This demo form has not sent your details. Connect a form service to receive enquiries.</p><button type="button" className="underlined-link" onClick={() => setSent(false)}>Write another note <ArrowRight size={14} /></button></div> : <><div className="form-row"><label>Your name<input value={name} onChange={e => setName(e.target.value)} required placeholder="How should we address you?" /></label><label>Phone number<input required type="tel" pattern="[0-9+() -]{8,18}" placeholder="+91 98765 43210" /></label></div><div className="form-row"><label>Email address<input required type="email" placeholder="you@example.com" /></label><label>Interested in<select defaultValue=""><option value="" disabled>Choose a category</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></label></div><label>Product, if known<input defaultValue={selectedProduct} placeholder="A surface you have in mind" /></label>{selectedProduct && <label>Required quantity (sq. ft.)<input type="number" min="1" step="1" placeholder="e.g. 450" /></label>}<label>Your message<textarea required rows={4} placeholder="Tell us a little about your project..." /></label><button type="submit" className="button button-dark">Prepare enquiry <ArrowUpRight size={15} /></button><small>Demo form only — your details are not transmitted or stored.</small></>}</form></section><section className="map-section"><iframe title="Map showing the KAILAS CERAMIX showroom location" src={showroom.mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-overlay"><p className="eyebrow">Find your way</p><h3>KAILAS<br /><em>CERAMIX</em></h3><span>{showroom.address}</span></div></section></>
}

function PageHero({ eyebrow, title, description, image, imageAlt }: { eyebrow: string; title: ReactNode; description: string; image: string; imageAlt?: string }) {
  const imageSrc = image.startsWith('http') ? image : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=2200&q=85`
  const mobileImageSrc = imageSrc.replace('w=2200', 'w=1000').replace('w=1100', 'w=900')
  return <section className="page-hero"><picture><source media="(max-width: 760px)" srcSet={mobileImageSrc} /><img src={imageSrc} alt={imageAlt || 'Textural architectural interior'} fetchPriority="high" /></picture><div className="page-hero-overlay" /><div className="page-hero-copy"><p className="eyebrow">{eyebrow}</p><h1 className="display">{title}</h1><p>{description}</p></div><span className="page-hero-index">KAILAS / SURFACES / 2026</span></section>
}

function ShowroomBlock() {
  return <section className="showroom-section section-pad"><div className="showroom-image reveal"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85" alt="An elegant modern bathroom with refined stone finishes" loading="lazy" /><span className="showroom-stamp">KAILAS<br />— CERAMIX</span></div><div className="showroom-copy reveal"><p className="eyebrow">A little more tangible</p><h2 className="display">Come see<br />how it <em>feels.</em></h2><p>Some things are best experienced in person. Touch the texture, see how the light moves, and take your time finding a surface that feels like yours.</p><div className="showroom-facts"><div><span>Find us</span><p>{showroom.address}</p></div><div><span>When we’re here</span><p>{showroom.hours}</p></div><div><span>Call us</span><p>{showroom.phone}</p></div></div><Link to="/contact" className="button button-dark">Plan a visit <ArrowUpRight size={15} /></Link><small>Working hours and contact details are demo placeholders.</small></div></section>
}

function FinalCta() {
  return <section className="final-cta"><p className="eyebrow">Your next chapter starts here</p><h2 className="display">Let’s make room<br />for <em>something good.</em></h2><p>Explore thoughtful surfaces and find a starting point for the space you have in mind.</p><div><Link to="/products" className="button button-dark">Explore surfaces <ArrowUpRight size={14} /></Link><Link to="/contact" className="button button-outline">Contact the showroom</Link></div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Link to="/" className="brand-lockup"><span className="brand-mark">K</span><span>KAILAS<span className="brand-period"> CERAMIX</span></span></Link><p>Premium tiles and sanitaryware for the spaces you call home.</p><a className="footer-social" href="https://instagram.com" target="_blank" rel="noreferrer"><Camera size={16} /> Follow along</a></div><div className="footer-links"><div><p className="eyebrow">Explore</p><Link to="/#categories">Categories</Link><Link to="/#collections">Collections</Link><Link to="/brands">Brands</Link><Link to="/about">Our story</Link><Link to="/contact">Get in touch</Link></div><div><p className="eyebrow">Categories</p>{categories.slice(0, 5).map(category => <Link key={category.slug} to={`/collections/${category.slug}`}>{category.name}</Link>)}</div><div><p className="eyebrow">Brands</p>{brands.slice(0, 5).map(brand => <Link key={brand.name} to={`/brands/${encodeURIComponent(brand.name)}`}>{brand.name}</Link>)}</div><div><p className="eyebrow">Visit us</p><span>{showroom.address}</span><a href="tel:+919876543210">{showroom.phone}</a><a href={`mailto:${showroom.email}`}>{showroom.email}</a><span>{showroom.hours}</span><a href={`https://wa.me/${showroom.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} KAILAS CERAMIX. Premium Tiles &amp; Sanitarywares.</span><span>Demo content throughout · <Link to="/contact">Say hello <ArrowUpRight size={11} /></Link></span></div></footer>
}

function NotFound() {
  return <section className="not-found"><p className="eyebrow">A little off the map</p><h1 className="display">This page took<br />a <em>different turn.</em></h1><Link to="/" className="button button-dark"><ArrowLeft size={14} /> Back home</Link></section>
}
