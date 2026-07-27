import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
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
import {
  navLinks,
  primaryEmail,
  productPages,
  industryPages,
  resourcePages,
  faqItems,
  siteName,
  siteUrl,
} from './siteData'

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

  const whyChoose = [
    'Qualified manufacturing-partner supply for dissolvable bridge and frac plug requirements',
    'Precision-engineered corrosion monitoring equipment meeting ASTM G1, NACE SP0775, and ASME standards',
    'Proven performance in upstream, midstream, downstream, and water treatment applications',
    'Application-specific materials, configurations, documentation, and technical quotation support',
  ]

  const mainCategories = [
    {
      title: 'Dissolvable Well Completion',
      description:
        'Magnesium-alloy bridge and frac plugs for temporary zonal isolation, plug-and-perf completions, and full-bore recovery without milling.',
      to: '/well-completion',
      icon: '⚙️',
    },
    {
      title: 'Corrosion Monitoring',
      description:
        'Quantitative corrosion rate measurement using ASTM G1-compliant coupons, access fittings, holders, and retrieval tools for live-system monitoring.',
      to: '/corrosion-monitoring',
      icon: '📊',
    },
    {
      title: 'Chemical Injection',
      description:
        'Fixed, retractable, and spray injection quills for continuous chemical dosing and treatment in pipelines and process vessels.',
      to: '/chemical-injection',
      icon: '💧',
    },
  ]

  const industriesList = [
    { title: 'Oil & Gas', to: '/industries/oil-gas' },
    { title: 'Water Treatment', to: '/industries/water-treatment' },
    { title: 'Petrochemical', to: '/industries/petrochemical' },
  ]

  return (
    <>
      <section className="hero home-hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Dissolvable Well Completion & Corrosion Management</p>
          <h1>Dissolvable bridge plugs and corrosion monitoring equipment</h1>
          <p className="hero-text">
            {siteName} supplies magnesium-alloy dissolvable bridge and frac plugs, ASTM-compliant
            corrosion monitoring hardware, and chemical injection quills for oil and gas,
            petrochemical, and water treatment operations.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/well-completion/dissolvable-bridge-plug">
              Explore Bridge Plugs
            </Link>
            <Link className="button button-secondary" to="/contact">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-grid">
        <div className="section-heading">
          <p className="eyebrow">Featured Well Completion Product</p>
          <h2>Dissolvable plugs for isolation without conventional drill-out</h2>
          <p>
            Separate product pages address the two terms buyers use most often while keeping the
            application and configuration differences clear.
          </p>
        </div>
        <div className="product-category-grid">
          <Link className="product-category-card" to="/well-completion/dissolvable-bridge-plug">
            <h3>Dissolvable Bridge Plug</h3>
            <p>Temporary zonal isolation, pressure testing, cementing, and intervention applications.</p>
            <span className="text-link">View bridge plug details →</span>
          </Link>
          <Link className="product-category-card" to="/well-completion/dissolvable-frac-plug">
            <h3>Dissolvable Frac Plug</h3>
            <p>Ball-seat stage isolation for multistage plug-and-perf fracturing operations.</p>
            <span className="text-link">View frac plug details →</span>
          </Link>
          <Link className="product-category-card" to="/resources/frac-plug-vs-bridge-plug">
            <h3>Frac Plug vs Bridge Plug</h3>
            <p>Compare terminology, configurations, applications, and the data required for selection.</p>
            <span className="text-link">Read the selection guide →</span>
          </Link>
        </div>
      </section>

      <section className="section section-grid">
        <div className="section-heading">
          <p className="eyebrow">Product Categories</p>
          <h2>Three product families for well completion and corrosion management</h2>
        </div>

        <div className="category-grid">
          {mainCategories.map((cat) => (
            <article className="category-card" key={cat.to}>
              <div className="category-icon">{cat.icon}</div>
              <h3>{cat.title}</h3>
              <p>{cat.description}</p>
              <Link className="text-link" to={cat.to}>
                View products
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-grid">
        <div className="section-heading">
          <p className="eyebrow">Why Choose HovoyPetro</p>
          <h2>Standards-driven quality for industrial corrosion management</h2>
        </div>

        <div className="features-grid">
          {whyChoose.map((feature, idx) => (
            <div className="feature-item" key={idx}>
              <span className="check-mark">✓</span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-grid">
        <div className="section-heading">
          <p className="eyebrow">Industry Applications</p>
          <h2>Serving upstream, midstream, downstream, and water treatment operations</h2>
        </div>

        <div className="industries-grid">
          {industriesList.map((ind) => (
            <Link className="industry-link" key={ind.to} to={ind.to}>
              <h3>{ind.title}</h3>
              <span className="arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-cta">
        <div className="section-heading">
          <h2>Need a dissolvable plug or corrosion monitoring quotation?</h2>
          <p>Send the operating conditions, dimensions, materials, and quantity for a technical review.</p>
        </div>
        <Link className="button button-primary button-large" to="/contact">
          Start the Conversation
        </Link>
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
      desc: 'ASTM G1-compliant corrosion coupons, access fittings, coupon holders, and retrieval tools for live-system monitoring.',
      heroDesc: 'Complete system for ASTM G1-compliant corrosion rate measurement in operating pipelines and vessels.',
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
    .filter(Boolean)
  const relatedResources = (product.relatedResourceSlugs ?? [])
    .map((s) => resourcePages.find((r) => r.slug === s))
    .filter(Boolean)

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">{product.heroEyebrow}</p>
          <h1>{product.heroTitle}</h1>
          <p>{product.summary}</p>
        </div>
      </section>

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
                key={related!.slug}
                to={`/${related!.category}/${related!.slug}`}
              >
                <h3>{related!.title}</h3>
                <p>{related!.summary}</p>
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
                key={resource!.slug}
                to={`/resources/${resource!.slug}`}
              >
                <h3>{resource!.title}</h3>
                <p>{resource!.summary}</p>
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
          Our manufacturing facility is equipped for precision machining and assembly of corrosion monitoring
          equipment, chemical injection quills, and related systems. We maintain strict quality controls aligned
          with ASTM G1, NACE SP0775, and ASME standards throughout the production process.
        </p>
        <ul className="capabilities-list">
          <li>Precision CNC machining and forming</li>
          <li>Material testing and certification</li>
          <li>Assembly and final inspection</li>
          <li>Packaging and export preparation</li>
          <li>Custom configuration support</li>
        </ul>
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
