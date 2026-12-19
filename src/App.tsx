import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BLOG_ARTICLES } from './data/blogData';
import { CONTACT_INFO, PageRoute } from './data/siteData';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { ClientsPage } from './components/ClientsPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar, NavKey } from './components/Navbar';
import { ServicesPage } from './components/ServicesPage';
import { useSeo } from './hooks/useSeo';

function parseRouteFromUrl(): { page: PageRoute; articleSlug: string | null } {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (pathname === '/about') return { page: 'about', articleSlug: null };
  if (pathname === '/services') return { page: 'services', articleSlug: null };
  if (pathname === '/clients') return { page: 'clients', articleSlug: null };
  if (pathname === '/contact') return { page: 'contact', articleSlug: null };
  if (pathname === '/blogs') return { page: 'blogs', articleSlug: params.get('article') };
  if (pathname.startsWith('/blogs/')) {
    const slug = pathname.slice('/blogs/'.length);
    return { page: 'blogs', articleSlug: slug || null };
  }

  return { page: 'home', articleSlug: null };
}

function syncBrowserUrl(page: PageRoute, articleSlug?: string | null) {
  let nextPath = '/';
  if (page === 'about') nextPath = '/about';
  else if (page === 'services') nextPath = '/services';
  else if (page === 'clients') nextPath = '/clients';
  else if (page === 'contact') nextPath = '/contact';
  else if (page === 'blogs') {
    nextPath = articleSlug ? `/blogs/${articleSlug}` : '/blogs';
  }
  window.history.pushState({ page, articleSlug: articleSlug || null }, '', nextPath);
}

export default function App() {
  const initialRoute = useMemo(() => parseRouteFromUrl(), []);
  const [page, setPage] = useState<PageRoute>(initialRoute.page);
  const [activeNav, setActiveNav] = useState<NavKey>(initialRoute.page);
  const [focusServiceId, setFocusServiceId] = useState<string | null>(null);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    initialRoute.articleSlug
  );
  const [prefillService, setPrefillService] = useState<string | null>(null);
  const [pendingFaqScroll, setPendingFaqScroll] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromUrl();
      setPage(next.page);
      setActiveNav(next.page);
      setActiveArticleSlug(next.articleSlug);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeArticle = useMemo(
    () =>
      page === 'blogs' && activeArticleSlug
        ? BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null
        : null,
    [page, activeArticleSlug]
  );

  const seoPayload = useMemo(() => {
    if (activeArticle) {
      return {
        title: activeArticle.seoTitle,
        description: activeArticle.metaDescription,
        canonicalPath: `/blogs/${activeArticle.slug}`,
        ogType: 'article' as const,
        ogImage: activeArticle.image,
      };
    }

    switch (page) {
      case 'about':
        return {
          title: 'About Us | Omega Consultants, Kolhapur',
          description:
            'Omega Consultants specializes in vibration condition monitoring, fault diagnosis, laser alignment, in-situ balancing, and NDT across Maharashtra & Karnataka.',
          canonicalPath: '/about',
        };
      case 'services':
        return {
          title: 'Services | Vibration, Balancing, Alignment & NDT | Omega Consultants',
          description:
            'Explore vibration analysis, in-situ dynamic balancing, laser shaft alignment, gearbox diagnostics, UT/MPI/DP NDT, stress relieving & boiler thickness checks.',
          canonicalPath: '/services',
        };
      case 'clients':
        return {
          title: 'Valuable Customers | 34+ Plants in MH & KA | Omega Consultants',
          description:
            'Trusted by 34+ cooperative and private sugar factories, co-generation projects, and power plants across Maharashtra and Karnataka.',
          canonicalPath: '/clients',
        };
      case 'blogs':
        return {
          title: 'Technical Guides & Insights | Omega Consultants',
          description:
            'Field guides on condition monitoring, in-situ dynamic balancing, laser alignment, planetary gearboxes, NDT (UT/MPI/DP) & boiler thickness surveys.',
          canonicalPath: '/blogs',
        };
      case 'contact':
        return {
          title: 'Contact Omega Consultants | Kolhapur, Maharashtra',
          description: `Contact ${CONTACT_INFO.contactPerson} at ${CONTACT_INFO.phonePrimary} or ${CONTACT_INFO.email} — Panchgaon Road, Kolhapur.`,
          canonicalPath: '/contact',
        };
      default:
        return {
          title: 'Omega Consultants | Condition Monitoring, Balancing & NDT Services',
          description:
            'Condition monitoring, vibration analysis, laser alignment, in-situ dynamic balancing, UT/MPI/DP NDT & boiler thickness inspection from Kolhapur.',
          canonicalPath: '/',
        };
    }
  }, [page, activeArticle]);

  useSeo(seoPayload);

  useEffect(() => {
    if (page === 'home' && pendingFaqScroll) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById('faq');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPendingFaqScroll(false);
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [page, pendingFaqScroll]);

  const handleNavigate = useCallback(
    (target: NavKey) => {
      if (target === 'faq') {
        setActiveNav('home');
        if (page === 'home') {
          const el = document.getElementById('faq');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          setPage('home');
          setActiveArticleSlug(null);
          syncBrowserUrl('home');
          setPendingFaqScroll(true);
        }
        return;
      }

      setFocusServiceId(null);
      setActiveArticleSlug(null);
      setPage(target);
      setActiveNav(target);
      syncBrowserUrl(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [page]
  );

  const handleNavigateServices = useCallback((serviceId?: string) => {
    setFocusServiceId(serviceId || null);
    setActiveArticleSlug(null);
    setPage('services');
    setActiveNav('services');
    syncBrowserUrl('services');
    if (!serviceId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateBlogs = useCallback((articleSlug?: string) => {
    setFocusServiceId(null);
    setActiveArticleSlug(articleSlug || null);
    setPage('blogs');
    setActiveNav('blogs');
    syncBrowserUrl('blogs', articleSlug || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectArticle = useCallback((slug: string | null) => {
    setActiveArticleSlug(slug);
    syncBrowserUrl('blogs', slug);
  }, []);

  const handleNavigateContact = useCallback((serviceTitle?: string) => {
    setPrefillService(serviceTitle || null);
    setActiveArticleSlug(null);
    setPage('contact');
    setActiveNav('contact');
    syncBrowserUrl('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F293A]">
        <Navbar activeNav={activeNav} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${activeArticleSlug || 'index'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {page === 'home' && (
                <HomePage
                  onNavigateAbout={() => handleNavigate('about')}
                  onNavigateServices={handleNavigateServices}
                  onNavigateClients={() => handleNavigate('clients')}
                  onNavigateBlogs={handleNavigateBlogs}
                  onNavigateContact={handleNavigateContact}
                />
              )}

              {page === 'about' && (
                <AboutPage
                  onNavigateServices={handleNavigateServices}
                  onNavigateClients={() => handleNavigate('clients')}
                  onNavigateContact={() => handleNavigateContact()}
                />
              )}

              {page === 'services' && (
                <ServicesPage
                  focusServiceId={focusServiceId}
                  onRequestService={(title) => handleNavigateContact(title)}
                />
              )}

              {page === 'clients' && (
                <ClientsPage onRequestAudit={() => handleNavigateContact()} />
              )}

              {page === 'blogs' && (
                <BlogPage
                  activeArticleSlug={activeArticleSlug}
                  onSelectArticle={handleSelectArticle}
                  onRequestService={(title) => handleNavigateContact(title)}
                />
              )}

              {page === 'contact' && <ContactPage prefillService={prefillService} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onSelectService={(serviceId) => handleNavigateServices(serviceId)}
        />
      </div>
    </MotionConfig>
  );
}
