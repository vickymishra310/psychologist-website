import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { blogPosts } from '@/data/content';
import { site } from '@/data/site';
import Home from '@/pages/Home';
const About = lazy(() => import('@/pages/About'));
const HowCanIHelp = lazy(() => import('@/pages/HowCanIHelp'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogArticle = lazy(() => import('@/pages/BlogArticle'));
const MyApproach = lazy(() => import('@/pages/MyApproach'));
const FAQs = lazy(() => import('@/pages/FAQs'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const Terms = lazy(() => import('@/pages/Terms'));
const Disclaimer = lazy(() => import('@/pages/Disclaimer'));
const CookiePolicy = lazy(() => import('@/pages/CookiePolicy'));
const ClientPolicies = lazy(() => import('@/pages/ClientPolicies'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const Contact = lazy(() => import('@/pages/Contact'));

const pageMetadata = {
  '/': {
    title: `${site.name} | Counselling and Career Guidance`,
    description: 'Explore counselling, emotional wellbeing, and career guidance with Nikitha Choudhary in Ahmedabad, across India, and online internationally.',
  },
  '/about': {
    title: `About ${site.name} | Psychologist`,
    description: 'Meet Nikitha Choudhary and learn about her collaborative, client-centred approach to counselling.',
  },
  '/how-can-i-help': {
    title: `Therapy and Support Areas | ${site.name}`,
    description: 'Explore individual and couples counselling, emotional wellbeing, family-related concerns, and career guidance.',
  },
  '/blog': {
    title: `Mental Wellness Journal | ${site.name}`,
    description: 'Read reflections on counselling, relationships, self-esteem, career, and emotional wellbeing.',
  },
  '/my-approach': {
    title: `My Approach to Counselling | ${site.name}`,
    description: 'Learn what to expect from a collaborative, conversational, reflective, and practical counselling approach.',
  },
  '/contact': {
    title: `Contact ${site.name} | Enquiries and Sessions`,
    description: 'Contact Nikitha Choudhary to ask a question or enquire about counselling in Ahmedabad, across India, or online internationally.',
  },
  '/faqs': {
    title: `Frequently Asked Questions | ${site.name}`,
    description: 'Find answers to common questions about sessions, confidentiality, fees, and getting started.',
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${site.name}`,
    description: 'Read how this website handles contact enquiries and personal information.',
  },
  '/terms': {
    title: `Terms and Conditions | ${site.name}`,
    description: 'Review the terms for using this website and enquiring about psychological services.',
  },
  '/disclaimer': {
    title: `Disclaimer | ${site.name}`,
    description: 'Understand the limits of this website’s educational content and the emergency resources it provides.',
  },
  '/cookie-policy': {
    title: `Cookie Policy | ${site.name}`,
    description: 'See what browser storage and analytics this website currently uses and how to manage the notice preference.',
  },
  '/client-policies': {
    title: `Client Policies and Guidelines | ${site.name}`,
    description: 'Review counselling policies for confidentiality, sessions, appointments, payment, communication, and client responsibilities.',
  },
};

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const articleSlug = path.startsWith('/blog/') ? decodeURIComponent(path.slice('/blog/'.length)) : null;
    const article = articleSlug ? blogPosts.find((post) => post.slug === articleSlug) : null;
    const metadata = article
      ? { title: `${article.title} | ${site.name}`, description: article.excerpt }
      : pageMetadata[path] ?? {
          title: `Page Not Found | ${site.name}`,
          description: `The page you requested could not be found. Return to the ${site.name} home page.`,
        };

    document.title = metadata.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute('content', metadata.description);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <Layout>
        <Suspense fallback={<div className="min-h-[60vh] bg-cream-50" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-can-i-help" element={<HowCanIHelp />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogArticle />} />
            <Route path="/my-approach" element={<MyApproach />} />
            <Route path="/testimonials" element={<Navigate to="/my-approach" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/client-policies" element={<ClientPolicies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
