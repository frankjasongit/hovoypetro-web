import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import '@fontsource-variable/ibm-plex-sans'
import {
  createContext,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import './App.css'
import corrosionCouponFamily from './assets/corrosion-coupon-family.jpg'
import corrosionCouponQuality from './assets/corrosion-coupon-quality.jpg'
import partnerCncWorkshop from './assets/partner-cnc-workshop.jpg'
import partnerMachiningCenter from './assets/partner-machining-center.jpg'
import {
  corrosionCouponDetails,
  navLinks,
  primaryEmail,
  productPages,
  industryPages,
  resourcePages,
  faqItems,
  siteName,
  siteUrl,
} from './siteData'
import type { ProductPage as ProductPageData, ResourcePage as ResourcePageData } from './siteData'

type MetaConfig = {
  title: string
  description: string
  path: string
}

export type MetaSnapshot = Partial<MetaConfig>
export const MetaContext = createContext<MetaSnapshot | null>(null)

function ensureMetaAttribute(
  selector: string,
  attributeName: 'name' | 'property',
  attributeValue: string,
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attributeName, attributeValue)
    document.head.appendChild(tag)
  }

  return tag
}

function usePageMeta({ title, description, path }: MetaConfig) {
  const metaSnapshot = useContext(MetaContext)

  if (metaSnapshot) {
    metaSnapshot.title = title
    metaSnapshot.description = description
    metaSnapshot.path = path
  }

  useEffect(() => {
    document.title = title

    const descriptionTag = ensureMetaAttribute('meta[name="description"]', 'name', 'description')
    descriptionTag.content = description

    const ogTitleTag = ensureMetaAttribute('meta[property="og:title"]', 'property', 'og:title')
    ogTitleTag.content = title

    const ogDescriptionTag = ensureMetaAttribute(
      'meta[property="og:description"]',
      'property',
      'og:description',
    )
    ogDescriptionTag.content = description

    const canonicalUrl = `${siteUrl}${path}`
    const ogUrlTag = ensureMetaAttribute('meta[property="og:url"]', 'property', 'og:url')
    ogUrlTag.content = canonicalUrl

    let canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalTag) {
      canonicalTag = document.createElement('link')
      canonicalTag.rel = 'canonical'
      document.head.appendChild(canonicalTag)
    }
    canonicalTag.href = canonicalUrl
  }, [description, path, title])
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return null
}

function SiteLayout({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const closeMenuTimer = useRef<number | null>(null)
  const openMenuTimer = useRef<number | null>(null)

  const cancelMenuOpen = () => {
    if (openMenuTimer.current !== null) {
      window.clearTimeout(openMenuTimer.current)
      openMenuTimer.current = null
    }
  }

  const cancelMenuClose = () => {
    if (closeMenuTimer.current !== null) {
      window.clearTimeout(closeMenuTimer.current)
      closeMenuTimer.current = null
    }
  }

  const scheduleMenuOpen = (label: string) => {
    cancelMenuOpen()
    cancelMenuClose()
    openMenuTimer.current = window.setTimeout(() => {
      setOpenMenu(label)
    }, 90)
  }

  const scheduleMenuClose = () => {
    cancelMenuClose()
    cancelMenuOpen()
    closeMenuTimer.current = window.setTimeout(() => {
      setOpenMenu(null)
    }, 240)
  }

  const openMenuFor = (label: string) => {
    cancelMenuClose()
    cancelMenuOpen()
    setOpenMenu(label)
  }

  useEffect(() => {
    const updateTopbarState = () => {
      setIsScrolled(window.scrollY > 20)
    }

    updateTopbarState()
    window.addEventListener('scroll', updateTopbarState, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateTopbarState)
    }
  }, [])

  useEffect(() => {
    setOpenMenu(null)
    setIsMobileMenuOpen(false)
    cancelMenuClose()
    cancelMenuOpen()
  }, [location.pathname])

  const currentYear = new Date().getFullYear()

  return (
    <div className="site-shell">
      <header className={isScrolled ? 'topbar topbar-scrolled' : 'topbar'}>
        <div className="topbar-inner">
          <Link className="brand-lockup" to="/">
            <div className="brand-badge">HP</div>
            <div>
              <p className="brand-name">{siteName}</p>
              <p className="brand-tag">Corrosion monitoring, chemical injection & well completion</p>
            </div>
          </Link>

          <nav className="topnav" aria-label="Primary">
            {navLinks.filter((item) => item.to !== '/contact').map((item) => {
              const hasChildren = item.children && item.children.length > 0
              return (
                <div
                  className="navitem"
                  key={item.label}
                  onMouseEnter={() => hasChildren && scheduleMenuOpen(item.label)}
                  onMouseLeave={() => hasChildren && scheduleMenuClose()}
                >
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? 'navlink navlink-parent navlink-active' : 'navlink navlink-parent'
                    }
                    to={item.to}
                    aria-expanded={hasChildren && openMenu === item.label}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <span className="nav-caret" aria-hidden="true">
                        ▾
                      </span>
                    )}
                  </NavLink>

                  {hasChildren && openMenu === item.label && (
                    <div
                      className="mega-menu-shell"
                      onMouseEnter={() => {
                        cancelMenuClose()
                        cancelMenuOpen()
                      }}
                      onMouseLeave={scheduleMenuClose}
                    >
                      <div className="mega-menu-backdrop" aria-hidden="true"></div>
                      <div className="mega-menu-surface" role="group" aria-label={item.label}>
                        <div className="mega-menu-grid">
                          <div className="mega-menu-intro">
                            <p className="mega-menu-eyebrow">Category</p>
                            <h3>{item.label}</h3>
                            <p>{item.description ?? 'Explore product lines, specifications, and technical details.'}</p>
                            <Link className="mega-menu-cta" to={item.to}>
                              View {item.label}
                            </Link>
                          </div>
                          <div className="mega-menu-links">
                            {item.children.map((child) => (
                              <Link className="mega-menu-link" key={child.to} to={child.to}>
                                <div className="mega-menu-link-title">{child.label}</div>
                                {child.description && (
                                  <div className="mega-menu-link-desc">{child.description}</div>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}

            <NavLink
              className={({ isActive }) =>
                isActive ? 'button button-primary nav-cta nav-cta-active' : 'button button-primary nav-cta'
              }
              to="/contact"
            >
              Contact
            </NavLink>
          </nav>

          <button
            className="mobile-menu-toggle"
            aria-label="Toggle mobile menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="mobile-menu" aria-label="Mobile">
            {navLinks.map((item) => (
              <div key={item.label}>
                <NavLink className="mobile-menu-link" to={item.to}>
                  {item.label}
                </NavLink>
                {item.children && (
                  <div className="mobile-menu-children">
                    {item.children.map((child) => (
                      <NavLink className="mobile-menu-child-link" key={child.to} to={child.to}>
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </header>

      <main className="page-shell" key={location.pathname}>
        {children}
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <section className="footer-brand-panel">
            <div className="footer-brand-lockup">
              <div className="brand-badge footer-brand-badge">HP</div>
              <div>
                <p className="brand-name">{siteName}</p>
                <p className="brand-tag">Corrosion monitoring, chemical injection & well completion solutions</p>
              </div>
            </div>
            <p className="footer-note">
              {siteName} manufactures precision corrosion monitoring equipment, chemical injection quills,
              and dissolvable well completion tools for oil & gas, water treatment, and petrochemical applications.
            </p>
            <div className="footer-email-stack">
              <a href={`mailto:${primaryEmail}`}>{primaryEmail}</a>
            </div>
            <div className="footer-brand-actions">
              <Link className="button button-primary footer-action" to="/contact">
                Get in Touch
              </Link>
            </div>
          </section>

          <nav className="footer-column" aria-label="Products">
            <p className="footer-heading">Products</p>
            <div className="footer-link-list">
              <Link className="footer-link" to="/corrosion-monitoring">
                Corrosion Monitoring
              </Link>
              <Link className="footer-link" to="/corrosion-monitoring/corrosion-coupons">
                Corrosion Coupons
              </Link>
              <Link className="footer-link" to="/corrosion-monitoring/access-fittings">
                Access Fittings
              </Link>
              <Link className="footer-link" to="/chemical-injection">
                Chemical Injection
              </Link>
              <Link className="footer-link" to="/chemical-injection/fixed-quill">
                Fixed Quill
              </Link>
              <Link className="footer-link" to="/chemical-injection/retractable-quill">
                Retractable Quill
              </Link>
              <Link className="footer-link" to="/well-completion">
                Well Completion
              </Link>
              <Link className="footer-link" to="/well-completion/dissolvable-frac-plug">
                Dissolvable Frac Plug
              </Link>
              <Link className="footer-link" to="/well-completion/dissolvable-bridge-plug">
                Dissolvable Bridge Plug
              </Link>
            </div>
          </nav>

          <nav className="footer-column" aria-label="Resources">
            <p className="footer-heading">Resources</p>
            <div className="footer-link-list">
              <Link className="footer-link" to="/resources/corrosion-coupon-selection-guide">
                Coupon Guide
              </Link>
              <Link className="footer-link" to="/resources/injection-quill-selection-guide">
                Quill Guide
              </Link>
              <Link className="footer-link" to="/resources/astm-g1-guide">
                ASTM G1 Guide
              </Link>
            </div>
          </nav>

          <nav className="footer-column" aria-label="Company">
            <p className="footer-heading">Company</p>
            <div className="footer-link-list">
              <Link className="footer-link" to="/about">
                About
              </Link>
              <Link className="footer-link" to="/contact">
                Contact
              </Link>
              <a className="footer-link" href="https://www.hovoy.cn" target="_blank" rel="noopener noreferrer">
                Hovoy.cn
              </a>
            </div>
          </nav>
        </div>

        <div className="footer-base">
          <p className="footer-base-copy">© {currentYear} {siteName}. All rights reserved.</p>
          <div className="footer-base-links">
            <Link className="footer-link footer-link-compact" to="/contact">
              Contact
            </Link>
            <Link className="footer-link footer-link-compact" to="/about">
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function HomePage() {
  usePageMeta({
    title: `Dissolvable Bridge Plugs & Corrosion Monitoring Equipment | ${siteName}`,
    description:
      'HovoyPetro supplies dissolvable bridge and frac plugs, corrosion monitoring equipment, and chemical injection quills for oil and gas operations.',
    path: '/',
  })

  const mainCategories = [
    {
      index: '01',
      title: 'Dissolvable Well Completion',
      description:
        'Magnesium-alloy isolation tools selected for the pressure, temperature, fluid chemistry, and required dissolution window.',
      products: 'Bridge plugs / frac plugs / dissolvable balls',
      to: '/well-completion',
    },
    {
      index: '02',
      title: 'Corrosion Monitoring',
      description:
        'Coupon-based monitoring hardware for repeatable corrosion-rate measurement in pipelines and process systems.',
      products: 'Coupons / access fittings / holders / retrieval tools',
      to: '/corrosion-monitoring',
    },
    {
      index: '03',
      title: 'Chemical Injection',
      description:
        'Application-specific quills for controlled inhibitor, biocide, and treatment-chemical delivery.',
      products: 'Fixed / retractable / spray quills',
      to: '/chemical-injection',
    },
  ]

  const industriesList = [
    { title: 'Upstream & Midstream', detail: 'Completion, production, and pipeline integrity', to: '/industries/oil-gas' },
    { title: 'Water Treatment', detail: 'Process control and asset-life monitoring', to: '/industries/water-treatment' },
    { title: 'Petrochemical', detail: 'Corrosion measurement and chemical delivery', to: '/industries/petrochemical' },
  ]

  return (
    <>
      <section
        className="home-hero"
        id="top"
        aria-label="Dissolvable plug product overview"
      >
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-kicker">HovoyPetro / Dissolvable well completion</p>
            <h1>Dissolvable bridge plugs for intervention-free isolation</h1>
            <p className="home-hero-text">
              Magnesium-alloy bridge and frac plugs configured around the well environment,
              isolation period, and full-bore recovery target.
            </p>
            <div className="home-hero-actions">
              <Link className="button home-button-primary" to="/well-completion/dissolvable-bridge-plug">
                View bridge plugs
              </Link>
              <Link className="home-inline-link" to="/resources/frac-plug-vs-bridge-plug">
                Compare plug types <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="home-spec-rail" aria-label="Typical configurable operating envelope">
          <div>
            <span>Pressure</span>
            <strong>Up to 10,000 psi</strong>
          </div>
          <div>
            <span>Temperature</span>
            <strong>86–302°F</strong>
          </div>
          <div>
            <span>Casing range</span>
            <strong>4½–5½ in</strong>
          </div>
          <div className="home-spec-note">
            <span>Selection basis</span>
            <strong>Well-specific configuration</strong>
          </div>
        </div>
      </section>

      <section className="home-engineering">
        <div className="home-section-shell home-engineering-grid">
          <p className="home-section-label">Engineering-led supply</p>
          <div className="home-engineering-copy">
            <h2>Start with the operating envelope, not a catalog number.</h2>
            <p>
              Send the casing, differential pressure, bottomhole temperature, fluid chemistry,
              isolation period, and setting method. Those conditions define the tool configuration
              and dissolution profile.
            </p>
          </div>
          <div className="home-input-list" aria-label="Required application data">
            <span>01 / Casing size and weight</span>
            <span>02 / Pressure and temperature</span>
            <span>03 / Fluid composition and salinity</span>
            <span>04 / Required isolation window</span>
          </div>
        </div>
      </section>

      <section className="home-plug-family">
        <div className="home-section-shell home-plug-grid">
          <div className="home-plug-intro">
            <p className="home-section-label">Dissolvable isolation</p>
            <h2>Two search terms. Two application paths. One engineering conversation.</h2>
            <p>
              Bridge-plug and frac-plug terminology overlaps, but buyers arrive with different
              jobs to solve. We keep both product routes clear without collapsing them into one page.
            </p>
          </div>
          <div className="home-plug-links">
            <Link to="/well-completion/dissolvable-bridge-plug">
              <span className="home-link-index">01</span>
              <span>
                <strong>Dissolvable Bridge Plug</strong>
                <small>Temporary zonal isolation, pressure testing, cementing, and intervention.</small>
              </span>
              <span className="home-link-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link to="/well-completion/dissolvable-frac-plug">
              <span className="home-link-index">02</span>
              <span>
                <strong>Dissolvable Frac Plug</strong>
                <small>Ball-seat stage isolation for multistage plug-and-perf operations.</small>
              </span>
              <span className="home-link-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link to="/resources/frac-plug-vs-bridge-plug">
              <span className="home-link-index">03</span>
              <span>
                <strong>Frac Plug vs Bridge Plug</strong>
                <small>Terminology, configurations, selection inputs, and application differences.</small>
              </span>
              <span className="home-link-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-products">
        <div className="home-section-shell">
          <div className="home-products-heading">
            <p className="home-section-label">Product lines</p>
            <h2>Equipment for the completion and production lifecycle</h2>
            <p>
              Focused product families for well isolation, corrosion measurement, and chemical delivery.
            </p>
          </div>
          <div className="home-product-list">
            {mainCategories.map((category) => (
              <Link key={category.to} to={category.to}>
                <span className="home-product-index">{category.index}</span>
                <span className="home-product-title">{category.title}</span>
                <span className="home-product-copy">
                  <span>{category.description}</span>
                  <small>{category.products}</small>
                </span>
                <span className="home-link-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-partner">
        <div className="home-section-shell">
          <div className="home-partner-heading">
            <p className="home-section-label">Manufacturing</p>
            <h2>From magnesium alloy to finished downhole tools.</h2>
            <p>
              Alloy development, casting, CNC machining, assembly, and inspection are coordinated
              as one production workflow for dissolvable-tool programs.
            </p>
          </div>

          <figure className="home-partner-primary">
            <img
              src={partnerCncWorkshop}
              alt="CNC machining workshop for dissolvable-tool production"
              loading="lazy"
            />
            <figcaption>
              <span>Machining floor</span>
              <strong>60+ machining systems</strong>
              <p>CNC centers, numerical-control lathes, milling, wire cutting, assembly, and forming equipment.</p>
            </figcaption>
          </figure>

          <div className="home-partner-secondary">
            <figure>
              <img
                src="/images/partner-magnesium-billets.jpg"
                alt="Magnesium-alloy billets ready for processing"
                loading="lazy"
              />
              <figcaption>
                <span>Material route</span>
                <strong>10,000 t annual magnesium-alloy capacity</strong>
                <p>Conventional, high-strength rare-earth, and controlled-dissolution magnesium alloys.</p>
              </figcaption>
            </figure>
            <figure>
              <img
                src={partnerMachiningCenter}
                alt="CNC machining center used for magnesium-alloy downhole-tool components"
                loading="lazy"
              />
              <figcaption>
                <span>Machining control</span>
                <strong>Machining precision to 0.02 mm</strong>
                <p>Actual tolerances are defined by component geometry and the process plan.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="home-assurance">
        <div className="home-section-shell">
          <p className="home-section-label">What supports the quotation</p>
          <div className="home-assurance-grid">
            <div>
              <span>01</span>
              <strong>Application review</strong>
              <p>Configuration based on operating conditions and the required service window.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Standards context</strong>
              <p>Product documentation aligned to relevant API, ISO, ASTM, NACE, and ASME requirements.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Material traceability</strong>
              <p>Material and inspection documentation defined against the purchase requirement.</p>
            </div>
            <div>
              <span>04</span>
              <strong>Manufacturing control</strong>
              <p>Production, inspection, and documentation coordinated across qualified processes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-industries">
        <div className="home-section-shell home-industries-grid">
          <div>
            <p className="home-section-label">Industries</p>
            <h2>Built for operating environments where failure is expensive.</h2>
          </div>
          <div className="home-industry-links">
            {industriesList.map((industry) => (
              <Link key={industry.to} to={industry.to}>
                <span>
                  <strong>{industry.title}</strong>
                  <small>{industry.detail}</small>
                </span>
                <span className="home-link-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-contact-band">
        <div className="home-section-shell home-contact-grid">
          <div>
            <p className="home-section-label">Technical quotation</p>
            <h2>Bring us the operating data. We will structure the product conversation.</h2>
          </div>
          <div className="home-contact-copy">
            <p>
              Include dimensions, materials, pressure, temperature, fluid chemistry, quantity,
              and required delivery date.
            </p>
            <Link className="button home-button-primary" to="/contact">
              Send application details
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function ProductCategoryPage() {
  const { category: routeCategory } = useParams<{ category: string }>()
  const location = useLocation()
  const category = routeCategory ?? location.pathname.split('/')[1]
  const categoryData = navLinks.find((n) => n.to === `/${category}`)

  if (!category) {
    return <Navigate to="/" replace />
  }

  const categoryLabel = categoryData?.label || category
  const categoryProducts = productPages.filter((p) => p.category === category)

  const categoryMetaMap: Record<string, { title: string; desc: string; heroDesc: string }> = {
    'corrosion-monitoring': {
      title: 'Corrosion Monitoring Products | HovoyPetro',
      desc: 'Corrosion coupons, access fittings, coupon holders, and retrieval tools for ASTM G1 and NACE SP0775 monitoring programs.',
      heroDesc: 'Complete hardware route for weight-loss corrosion monitoring in operating pipelines and vessels.',
    },
    'chemical-injection': {
      title: 'Chemical Injection Quills | HovoyPetro',
      desc: 'Fixed, retractable, and spray chemical injection quills for process dosing and continuous treatment.',
      heroDesc: 'Fixed, retractable, and spray injection systems for continuous chemical treatment and dosing.',
    },
    'well-completion': {
      title: 'Dissolvable Bridge & Frac Plugs | HovoyPetro',
      desc: 'Dissolvable bridge and frac plugs for temporary zonal isolation and plug-and-perf operations without conventional milling.',
      heroDesc: 'Magnesium-alloy bridge and frac plugs with application-specific isolation and dissolution profiles.',
    },
  }

  const metaMeta = categoryMetaMap[category] || categoryMetaMap['corrosion-monitoring']
  const metaTitle = metaMeta.title
  const metaDesc = metaMeta.desc

  usePageMeta({
    title: metaTitle,
    description: metaDesc,
    path: `/${category}`,
  })

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">{categoryLabel}</p>
          <h1>{categoryLabel}</h1>
          <p>{metaMeta.heroDesc}</p>
        </div>
      </section>

      <section className="section section-grid">
        <div className="product-category-grid">
          {categoryProducts.map((product) => (
            <Link
              className="product-category-card"
              key={product.slug}
              to={`/${category}/${product.slug}`}
            >
              {product.image && (
                <img
                  className="product-category-image"
                  src={product.image.src}
                  alt={product.image.alt}
                  loading="lazy"
                />
              )}
              <h3>{product.title}</h3>
              <p>{product.summary}</p>
              <span className="text-link">View details →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

type CorrosionCouponsPageProps = {
  product: ProductPageData
  relatedProducts: ProductPageData[]
  relatedResources: ResourcePageData[]
}

function CorrosionCouponsPage({
  product,
  relatedProducts,
  relatedResources,
}: CorrosionCouponsPageProps) {
  return (
    <>
      <section className="coupon-hero" aria-labelledby="coupon-page-title">
        <img
          className="coupon-hero-media"
          src={corrosionCouponFamily}
          alt="Strip, disc, cylindrical, erosion, and ladder corrosion coupon configurations"
        />
        <div className="coupon-hero-shade" aria-hidden="true" />
        <div className="coupon-hero-inner">
          <div className="coupon-hero-copy">
            <p className="eyebrow">{product.heroEyebrow}</p>
            <h1 id="coupon-page-title">{product.heroTitle}</h1>
            <p>{product.summary}</p>
            <div className="coupon-hero-actions">
              <Link className="button home-button-primary button-large" to="/contact">
                Request a quotation
              </Link>
              <a className="coupon-hero-link" href="#coupon-types">
                Compare coupon types <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
        <dl className="coupon-hero-rail">
          <div>
            <dt>Geometry</dt>
            <dd>Strip, disc, cylindrical, specialty</dd>
          </div>
          <div>
            <dt>Material route</dt>
            <dd>Process-matched alloy</dd>
          </div>
          <div>
            <dt>Surface</dt>
            <dd>Prepared to specification</dd>
          </div>
          <div>
            <dt>Traceability</dt>
            <dd>Serial, mass, dimensions, MTC</dd>
          </div>
        </dl>
      </section>

      <section className="coupon-intro">
        <div className="coupon-shell coupon-intro-grid">
          <p className="home-section-label">Weight-loss monitoring</p>
          <h2>A simple specimen. A disciplined measurement chain.</h2>
          <div className="coupon-intro-copy">
            <p>{product.intro}</p>
            <p>
              The most useful result begins with a defined alloy, prepared surface, installation
              position, exposure period, and post-exposure cleaning method.
            </p>
          </div>
        </div>
      </section>

      <section className="coupon-types" id="coupon-types">
        <div className="coupon-shell">
          <div className="coupon-section-heading">
            <p className="home-section-label">Coupon types</p>
            <h2>Select geometry from the monitoring objective.</h2>
            <p>
              Holder interface and flow condition narrow the choice. Dimensions and mounting details
              are then confirmed against the monitoring plan.
            </p>
          </div>
          <div className="coupon-type-table">
            <div className="coupon-type-header" aria-hidden="true">
              <span>Type</span>
              <span>Primary use</span>
              <span>Typical configuration</span>
            </div>
            {corrosionCouponDetails.types.map((type) => (
              <article className="coupon-type-row" key={type.index}>
                <div className="coupon-type-name">
                  <span>{type.index}</span>
                  <h3>{type.name}</h3>
                </div>
                <p>{type.purpose}</p>
                <p>{type.configuration}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="coupon-selection">
        <div className="coupon-shell">
          <div className="coupon-section-heading coupon-section-heading-light">
            <p className="home-section-label">Selection sequence</p>
            <h2>Define the specimen before defining the quantity.</h2>
          </div>
          <div className="coupon-selection-grid">
            {corrosionCouponDetails.selectionSteps.map((step) => (
              <div key={step.index}>
                <span>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="coupon-specification">
        <div className="coupon-shell coupon-specification-grid">
          <div>
            <div className="coupon-section-heading">
              <p className="home-section-label">Technical specification</p>
              <h2>Standard supply range</h2>
            </div>
            <table className="coupon-specs-table">
              <tbody>
                {product.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th scope="row">{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className="coupon-quote-inputs">
            <p className="home-section-label">For quotation</p>
            <h2>Send these inputs.</h2>
            <ol>
              {corrosionCouponDetails.quoteInputs.map((input, index) => (
                <li key={input}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {input}
                </li>
              ))}
            </ol>
            <Link className="text-link" to="/contact">
              Start a technical enquiry →
            </Link>
          </aside>
        </div>
      </section>

      <section className="coupon-quality">
        <div className="coupon-quality-media">
          <img
            src={corrosionCouponQuality}
            alt="Prepared strip coupons with inspection equipment and individual packaging"
            loading="lazy"
          />
        </div>
        <div className="coupon-quality-copy">
          <p className="home-section-label">Preparation & traceability</p>
          <h2>Every exposed surface needs a known starting point.</h2>
          <p>
            Initial mass, dimensions, finish, material identity, and serial reference establish the
            baseline for later weight-loss analysis.
          </p>
          <ul>
            {corrosionCouponDetails.deliverables.map((deliverable) => (
              <li key={deliverable}>{deliverable}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="coupon-reference">
        <div className="coupon-shell">
          <div className="coupon-section-heading">
            <p className="home-section-label">Reference data</p>
            <h2>Materials, standards, and service environments</h2>
          </div>
          <div className="coupon-reference-grid">
            <div>
              <h3>Available materials</h3>
              <ul>
                {product.materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Applicable standards</h3>
              <ul>
                {product.standards.map((standard) => (
                  <li key={standard}>{standard}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Applications</h3>
              <ul>
                {product.applications.map((application) => (
                  <li key={application}>{application}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="coupon-system">
        <div className="coupon-shell coupon-system-grid">
          <div>
            <p className="home-section-label">Complete monitoring assembly</p>
            <h2>Connect the coupon to the access system.</h2>
            <p>
              Pair the selected specimen with the holder, access fitting, and retrieval method
              required by the operating pressure and maintenance plan.
            </p>
          </div>
          <div className="coupon-system-links">
            {relatedProducts.map((related, index) => (
              <Link key={related.slug} to={`/${related.category}/${related.slug}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{related.title}</strong>
                <small>{related.summary}</small>
                <b aria-hidden="true">↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {relatedResources.length > 0 && (
        <section className="coupon-guides">
          <div className="coupon-shell coupon-guides-grid">
            <div>
              <p className="home-section-label">Technical guides</p>
              <h2>Plan the exposure and analysis.</h2>
            </div>
            <div>
              {relatedResources.map((resource) => (
                <Link key={resource.slug} to={`/resources/${resource.slug}`}>
                  <strong>{resource.title}</strong>
                  <span>{resource.summary}</span>
                  <b aria-hidden="true">→</b>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="coupon-cta">
        <div className="coupon-shell coupon-cta-grid">
          <div>
            <p className="home-section-label">Corrosion coupon enquiry</p>
            <h2>Send the alloy, geometry, finish, and quantity.</h2>
          </div>
          <div>
            <p>
              We will confirm the coupon configuration, documentation scope, packaging, and
              production lead time.
            </p>
            <Link className="button home-button-primary button-large" to="/contact">
              Request a quotation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function ProductPage() {
  const { slug, category: routeCategory } = useParams<{ slug: string; category: string }>()
  const location = useLocation()
  const category = routeCategory ?? location.pathname.split('/')[1]
  const product = productPages.find((p) => p.slug === slug && p.category === category)

  if (!product) {
    return <Navigate to="/" replace />
  }

  usePageMeta({
    title: product.metaTitle,
    description: product.metaDescription,
    path: `/${category}/${slug}`,
  })

  const relatedProducts = product.relatedSlugs
    .map((s) => productPages.find((p) => p.slug === s))
    .filter((related): related is ProductPageData => Boolean(related))
  const relatedResources = (product.relatedResourceSlugs ?? [])
    .map((s) => resourcePages.find((r) => r.slug === s))
    .filter((resource): resource is ResourcePageData => Boolean(resource))

  if (product.slug === 'corrosion-coupons') {
    return (
      <CorrosionCouponsPage
        product={product}
        relatedProducts={relatedProducts}
        relatedResources={relatedResources}
      />
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">{product.heroEyebrow}</p>
          <h1>{product.heroTitle}</h1>
          <p>{product.summary}</p>
        </div>
      </section>

      {product.image && (
        <section className="product-evidence">
          <div className="product-evidence-shell">
            <figure>
              <img src={product.image.src} alt={product.image.alt} />
              <figcaption>{product.image.caption}</figcaption>
            </figure>
            <div className="product-evidence-copy">
              <p className="eyebrow">Product configuration</p>
              <h2>Representative tool architecture</h2>
              <p>
                The photographed tool shows one available configuration. Final geometry, material route,
                sealing architecture, pressure rating, and dissolution window are selected for the
                completion program.
              </p>
              <dl>
                <div>
                  <dt>Quotation inputs</dt>
                  <dd>Casing, pressure, temperature, fluid chemistry, setting method</dd>
                </div>
                <div>
                  <dt>Configuration status</dt>
                  <dd>Selected and documented per application</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )}

      <section className="section section-narrow">
        <div className="product-intro">
          <h2>Overview</h2>
          <p>{product.intro}</p>
        </div>
      </section>

      <section className="section section-narrow">
        <h2>Key Features</h2>
        <ul className="features-list">
          {product.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="section section-full">
        <h2>Technical Specifications</h2>
        <table className="specs-table">
          <tbody>
            {product.specs.map((spec, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'specs-row-even' : ''}>
                <td className="specs-label">{spec.label}</td>
                <td className="specs-value">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section section-narrow">
        <h2>Available Materials</h2>
        <div className="materials-list">
          {product.materials.map((material, idx) => (
            <div className="material-item" key={idx}>
              {material}
            </div>
          ))}
        </div>
      </section>

      <section className="section section-narrow">
        <h2>Applicable Standards</h2>
        <ul className="standards-list">
          {product.standards.map((standard, idx) => (
            <li key={idx}>{standard}</li>
          ))}
        </ul>
      </section>

      <section className="section section-narrow">
        <h2>Applications</h2>
        <ul className="applications-list">
          {product.applications.map((app, idx) => (
            <li key={idx}>{app}</li>
          ))}
        </ul>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section section-grid">
          <h2>Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map((related) => (
              <Link
                className="related-product-card"
                key={related.slug}
                to={`/${related.category}/${related.slug}`}
              >
                <h3>{related.title}</h3>
                <p>{related.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {relatedResources.length > 0 && (
        <section className="section section-grid">
          <h2>Technical Guides</h2>
          <div className="related-products-grid">
            {relatedResources.map((resource) => (
              <Link
                className="related-product-card"
                key={resource.slug}
                to={`/resources/${resource.slug}`}
              >
                <h3>{resource.title}</h3>
                <p>{resource.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section section-cta">
        <h2>Need more information about this product?</h2>
        <p>Contact our technical team to discuss specifications, materials, or custom requirements.</p>
        <Link className="button button-primary button-large" to="/contact">
          Request Technical Discussion
        </Link>
      </section>
    </>
  )
}

function IndustryPage() {
  const { slug } = useParams<{ slug: string }>()
  const industry = industryPages.find((i) => i.slug === slug)

  if (!industry) {
    return <Navigate to="/" replace />
  }

  usePageMeta({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${slug}`,
  })

  const relatedProducts = industry.relatedProductSlugs
    .map((s) => productPages.find((p) => p.slug === s))
    .filter(Boolean)

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Industry Application</p>
          <h1>{industry.title}</h1>
          <p>{industry.summary}</p>
        </div>
      </section>

      <section className="section section-narrow">
        <h2>Challenges</h2>
        <ul className="challenges-list">
          {industry.challenges.map((challenge, idx) => (
            <li key={idx}>{challenge}</li>
          ))}
        </ul>
      </section>

      <section className="section section-narrow">
        <h2>Solutions</h2>
        <ul className="solutions-list">
          {industry.solutions.map((solution, idx) => (
            <li key={idx}>{solution}</li>
          ))}
        </ul>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section section-grid">
          <h2>Recommended Products</h2>
          <div className="industry-products-grid">
            {relatedProducts.map((product) => (
              <Link
                className="industry-product-card"
                key={product!.slug}
                to={`/${product!.category}/${product!.slug}`}
              >
                <h3>{product!.title}</h3>
                <p>{product!.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section section-cta">
        <h2>Let's discuss your {industry.title} application</h2>
        <p>Our technical team can recommend the right combination of products and solutions for your operating environment.</p>
        <Link className="button button-primary button-large" to="/contact">
          Schedule a Technical Review
        </Link>
      </section>
    </>
  )
}

function ResourcePage() {
  const { slug } = useParams<{ slug: string }>()
  const resource = resourcePages.find((r) => r.slug === slug)

  if (!resource) {
    return <Navigate to="/" replace />
  }

  usePageMeta({
    title: resource.metaTitle,
    description: resource.metaDescription,
    path: `/resources/${slug}`,
  })

  const relatedProducts = (resource.relatedProductSlugs ?? [])
    .map((s) => productPages.find((p) => p.slug === s))
    .filter(Boolean)

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Technical Resource</p>
          <h1>{resource.title}</h1>
          <p>{resource.summary}</p>
        </div>
      </section>

      <section className="section section-narrow resource-content">
        {resource.sections.map((section, idx) => (
          <div key={idx} className="resource-section">
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </div>
        ))}
      </section>

      {relatedProducts.length > 0 && (
        <section className="section section-grid">
          <h2>Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map((product) => (
              <Link
                className="related-product-card"
                key={product!.slug}
                to={`/${product!.category}/${product!.slug}`}
              >
                <h3>{product!.title}</h3>
                <p>{product!.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section section-cta">
        <h2>Have questions about this guide?</h2>
        <p>Contact our technical team for more detailed information or application-specific guidance.</p>
        <Link className="button button-primary button-large" to="/contact">
          Get Technical Support
        </Link>
      </section>
    </>
  )
}

function AboutPage() {
  usePageMeta({
    title: 'About HovoyPetro — Corrosion Monitoring & Chemical Injection',
    description:
      "Learn about HovoyPetro's manufacturing capability, quality standards, and commitment to serving industrial corrosion management needs.",
    path: '/about',
  })

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Company Profile</p>
          <h1>About HovoyPetro</h1>
          <p>Precision manufacturing for industrial corrosion monitoring and chemical injection solutions</p>
        </div>
      </section>

      <section className="section section-narrow">
        <h2>Company Overview</h2>
        <p>
          HovoyPetro is a specialized manufacturer of corrosion monitoring equipment, chemical injection
          systems, and well completion tools for the global oil & gas, water treatment, and petrochemical
          industries. We focus on precision engineering, standards compliance, and direct customer support.
        </p>
      </section>

      <section className="section section-narrow">
        <h2>Manufacturing Capability</h2>
        <p>
          HovoyPetro combines production capability for corrosion-management hardware with dedicated
          magnesium-alloy tool manufacturing. For well-completion programs, the workflow covers alloy
          development, melting and casting, extrusion, CNC machining, assembly, and final inspection.
        </p>
        <div className="about-capability-metrics">
          <div>
            <strong>10,000 t</strong>
            <span>Annual magnesium-alloy capacity</span>
          </div>
          <div>
            <strong>60+</strong>
            <span>Machining systems</span>
          </div>
          <div>
            <strong>0.02 mm</strong>
            <span>Machining precision capability</span>
          </div>
        </div>
        <div className="about-manufacturing-gallery">
          <figure>
            <img
              src={partnerCncWorkshop}
              alt="CNC machining workshop for dissolvable-tool production"
              loading="lazy"
            />
            <figcaption>CNC machining workshop</figcaption>
          </figure>
          <figure>
            <img
              src="/images/partner-magnesium-billets.jpg"
              alt="Magnesium-alloy billet inventory"
              loading="lazy"
            />
            <figcaption>Magnesium-alloy material route</figcaption>
          </figure>
          <figure>
            <img
              src={partnerMachiningCenter}
              alt="Machining center used for magnesium-alloy downhole-tool components"
              loading="lazy"
            />
            <figcaption>Precision machining equipment</figcaption>
          </figure>
        </div>
        <p className="about-capability-note">
          Capabilities and inspection requirements are confirmed against the final product specification.
        </p>
      </section>

      <section className="section section-narrow">
        <h2>Dissolvable Magnesium Materials Supply</h2>
        <p>
          In addition to finished downhole tools, we can supply dissolvable magnesium-based raw materials for
          customers with in-house manufacturing. We support alloy selection, dissolution rate tuning, and
          certification requirements to match specific well conditions.
        </p>
        <ul className="capabilities-list">
          <li>Magnesium-based alloy billets and bars</li>
          <li>Custom chemistries for controlled dissolution</li>
          <li>Material certificates (EN 10204 3.1) and traceability</li>
          <li>Prototype and pilot batch support</li>
        </ul>
      </section>

      <section className="section section-narrow">
        <h2>Quality & Standards</h2>
        <p>
          Every product is manufactured to exacting standards and includes certification documentation. We
          supply mill test reports (MTC) per EN 10204 Type 3.1 as standard, with additional testing and
          analysis available on request.
        </p>
      </section>

      <section className="section section-narrow">
        <h2>Our Commitment</h2>
        <p>
          We are committed to providing high-quality, standards-compliant equipment that enables our customers
          to measure, monitor, and control corrosion effectively. Direct supplier relationships, transparent
          communication, and technical support are core to how we serve our customers.
        </p>
      </section>

      <section className="section section-cta">
        <h2>Learn more about working with HovoyPetro</h2>
        <Link className="button button-primary button-large" to="/contact">
          Get in Touch
        </Link>
      </section>
    </>
  )
}

type ContactFormData = {
  name: string
  email: string
  company: string
  phone: string
  message: string
  productInterest: string
}

function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    productInterest: '',
  })

  const [submitted, setSubmitted] = useState(false)

  usePageMeta({
    title: 'Contact HovoyPetro — Technical & Sales Support',
    description: 'Reach out to HovoyPetro for technical inquiries, quotations, and project support.',
    path: '/contact',
  })

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // In a real application, this would send to a backend API
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
        productInterest: '',
      })
    }, 3000)
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Get in Touch</p>
          <h1>Contact HovoyPetro</h1>
          <p>Technical inquiries, quotations, and project support</p>
        </div>
      </section>

      <section className="section section-contact">
        <div className="contact-container">
          <div className="contact-form-section">
            <h2>Send us a message</h2>
            {submitted ? (
              <div className="contact-success">
                <h3>Thank you for your inquiry</h3>
                <p>We've received your message and will respond shortly.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="productInterest">Product/Service Interest</label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                  >
                    <option value="">Select a category</option>
                    <option value="corrosion-monitoring">Corrosion Monitoring Equipment</option>
                    <option value="corrosion-coupons">Corrosion Coupons</option>
                    <option value="access-fittings">Access Fittings</option>
                    <option value="coupon-holders">Coupon Holders</option>
                    <option value="retrieval-tools">Retrieval Tools</option>
                    <option value="chemical-injection">Chemical Injection Quills</option>
                    <option value="fixed-quill">Fixed Quill</option>
                    <option value="retractable-quill">Retractable Quill</option>
                    <option value="spray-quill">Spray Quill</option>
                    <option value="well-completion">Well Completion Tools</option>
                    <option value="dissolvable-frac-plug">Dissolvable Frac Plug</option>
                    <option value="dissolvable-bridge-plug">Dissolvable Bridge Plug</option>
                    <option value="dissolvable-magnesium-materials">Dissolvable Magnesium Materials</option>
                    <option value="other">Other / General Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project or inquiry..."
                    rows={5}
                  ></textarea>
                </div>

                <button type="submit" className="button button-primary form-submit">
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="contact-info-section">
            <h2>Direct Contact</h2>
            <div className="contact-info-block">
              <h3>Sales & Technical Support</h3>
              <p>
                <a href={`mailto:${primaryEmail}`}>{primaryEmail}</a>
              </p>
            </div>

            <div className="contact-info-block">
              <h3>Quick Links</h3>
              <ul className="contact-quick-links">
                <li>
                  <Link to="/corrosion-monitoring">Corrosion Monitoring Products</Link>
                </li>
                <li>
                  <Link to="/chemical-injection">Chemical Injection Quills</Link>
                </li>
                <li>
                  <Link to="/well-completion">Well Completion Tools</Link>
                </li>
                <li>
                  <Link to="/resources/corrosion-coupon-selection-guide">Coupon Selection Guide</Link>
                </li>
                <li>
                  <Link to="/resources/injection-quill-selection-guide">Quill Selection Guide</Link>
                </li>
                <li>
                  <Link to="/about">About HovoyPetro</Link>
                </li>
              </ul>
            </div>

            <div className="contact-info-block">
              <h3>Response Time</h3>
              <p>Most inquiries receive a response within 24 business hours.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          {faqItems.slice(0, 6).map((item, idx) => (
            <div className="faq-item" key={idx}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function NotFound() {
  usePageMeta({
    title: '404 — Page Not Found | HovoyPetro',
    description: 'The page you are looking for could not be found.',
    path: '/404',
  })

  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <p className="eyebrow">Error</p>
        <h1>404 — Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="button button-primary" to="/">
          Return to Home
        </Link>
      </div>
    </section>
  )
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/corrosion-monitoring"
            element={<ProductCategoryPage />}
          />
          <Route
            path="/corrosion-monitoring/:slug"
            element={<ProductPage />}
          />
          <Route
            path="/chemical-injection"
            element={<ProductCategoryPage />}
          />
          <Route
            path="/chemical-injection/:slug"
            element={<ProductPage />}
          />
          <Route
            path="/well-completion"
            element={<ProductCategoryPage />}
          />
          <Route
            path="/well-completion/:slug"
            element={<ProductPage />}
          />
          <Route path="/industries/:slug" element={<IndustryPage />} />
          <Route path="/resources/:slug" element={<ResourcePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteLayout>
    </>
  )
}

export default function App() {
  const metaSnapshot: MetaSnapshot = {}

  return (
    <BrowserRouter>
      <MetaContext.Provider value={metaSnapshot}>
        <AppRoutes />
      </MetaContext.Provider>
    </BrowserRouter>
  )
}
