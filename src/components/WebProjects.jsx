import React, { useState } from 'react';
import { Monitor, Layout, ShoppingBag, Code, ArrowUpRight, Sparkles } from 'lucide-react';
import WebModal from './WebModal';

export default function WebProjects() {
  const [selectedWebProject, setSelectedWebProject] = useState(null);

  const webProjects = [
    {
  id: 'shoplane-ecommerce',
  category: 'FRONTEND / E-COMMERCE WEBSITE',
  title: 'ShopLane — Responsive E-Commerce Storefront',
  tagline: 'Responsive shopping interface with product browsing, API-driven catalog, search, and interactive cart functionality.',
  domain: 'shoplane-ecommerce.app',
  bgGradient: 'radial-gradient(circle at 50% 50%, #39FF88 0%, #0A0A0A 100%)',
  techTags: ['HTML5', 'CSS3', 'JavaScript', 'REST API', 'Responsive UI'],
  fullDescription: 'Built a mobile-responsive e-commerce storefront using HTML, CSS, and vanilla JavaScript. The application provides a clean shopping experience with product listings, category navigation, search functionality, API-based product data, and lightweight cart interactions including adding and managing products.',
  highlights: [
    'Responsive e-commerce interface optimized for desktop and mobile screens',
    'Dynamic product catalog populated through API integration',
    'Interactive shopping cart with add-to-cart functionality and cart item management',
    'Product search and category-based browsing for easier discovery',
    'Clean storefront UI with promotional banner, product cards, pricing, and responsive layouts'
  ],
      liveUrl: 'https://github.com/AkishRaj/E-commerce_web'
    },
    {
  id: 'aura-ecommerce',
  category: 'E-COMMERCE / FRONTEND ARCHITECTURE',
  title: 'AURA — Editorial Luxury E-Commerce',
  tagline: 'A premium React storefront engineered around editorial design, seamless checkout, and conversion-focused UX.',
  domain: 'aura.shop',
  bgGradient: 'radial-gradient(circle at 50% 50%, #9A452C 0%, #211E19 100%)',
  techTags: ['React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Stripe', 'Vite'],
  fullDescription: 'Built a production-quality, frontend-only luxury e-commerce experience designed to feel like a boutique fashion and lifestyle house rather than a traditional marketplace. The storefront combines an editorial 12-column layout, optimistic cart interactions, protected checkout flows, mock JWT authentication, Stripe test-mode payments, and a performance-focused architecture.',
  highlights: [
    'Editorial 12-column storefront with asymmetric layouts, responsive imagery, and luxury-focused design system',
    'Optimistic RTK Query cart with instant UI updates, rollback handling, stock validation, and persistent local mock database',
    'Three-step checkout with Stripe test-mode integration, offline payment fallback, protected routes, and complete order journey'
  ],
  liveUrl: 'https://github.com/AkishRaj/Aura-Ecommerce'
},
    {
      id: 'parallax-scrolling-web-demo',
      category: 'FRONTEND / SCROLL INTERACTION',
      title: 'Parallax Scrolling Web Demo',
      tagline: 'A lightweight vanilla web experience showcasing layered parallax effects and scroll-triggered animation.',
      domain: 'scrolling-web-demo.io',
      bgGradient: 'radial-gradient(circle at 50% 50%, #6CCBFF 0%, #101828 100%)',
      techTags: ['HTML5', 'CSS3', 'JavaScript'],
      fullDescription: 'Built a lightweight interactive web page using pure HTML, CSS, and JavaScript, focused on creating depth through layered parallax movement and scroll-triggered visual effects. The project keeps the architecture intentionally simple with only three core files while using multiple visual layers to create an immersive scrolling experience.',
      highlights: [ 'Pure HTML, CSS, and JavaScript implementation with no frameworks or dependencies', 'Layered parallax animation using hills, trees, leaves, and foreground elements that respond to scrolling', 'Minimal three-file architecture designed as a lightweight demonstration of scroll-based web animation' ],
      liveUrl: 'https://github.com/AkishRaj/parallax-scrolling-web-demo'
    }
  ];

  return (
    <section id="web-projects" className="relative w-full py-28 px-6 md:px-16 bg-[#0A0A0A] border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-web)] tracking-widest uppercase mb-2">
              <span className="w-8 h-[1px] bg-[var(--accent-web)]" />
              <span> // FRONTEND WEB STACK</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-[#F5F5F0] tracking-tight">
              WEB DEVELOPMENT <br />
              <span className="text-[var(--accent-web)]">&amp; CREATIVE BUILDS</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-[#8E8E93] max-w-sm">
            [MOCKUP STACK] · 3D TILT CARDS · WORDPRESS, SHOPIFY &amp; FRONTEND WEB APPS
          </div>
        </div>

        {/* Browser Window Cards Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {webProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedWebProject(project)}
              className="group relative bg-[#121212] rounded-xl border border-[#222] hover:border-[var(--accent-web)] transition-all duration-500 overflow-hidden cursor-pointer shadow-xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(91,92,251,0.15)] flex flex-col justify-between"
              data-cursor="VIEW SITE"
            >
              {/* Browser Window Chrome Top Bar */}
              <div className="bg-[#1A1A1A] p-3 border-b border-[#222] flex items-center justify-between font-mono text-[11px] text-[#8E8E93]">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <div className="bg-[#0A0A0A] px-3 py-0.5 rounded text-[10px] text-[#8E8E93] truncate max-w-[180px]">
                  {project.domain}
                </div>
                <ArrowUpRight size={14} className="text-[var(--accent-web)] group-hover:rotate-45 transition-transform" />
              </div>

              {/* Card Preview Visual */}
              <div className="relative aspect-video bg-[#0A0A0A] p-6 flex flex-col items-center justify-center text-center overflow-hidden border-b border-[#1F1F1F]">
                <div 
                  className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: project.bgGradient }}
                />
                <div className="relative z-10 space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#333] group-hover:border-[var(--accent-web)] flex items-center justify-center text-[var(--accent-web)] mx-auto transition-colors">
                    {idx === 0 ? <Layout size={24} /> : idx === 1 ? <ShoppingBag size={24} /> : <Code size={24} />}
                  </div>
                  <span className="font-mono text-[10px] text-[var(--accent-web)] block font-bold tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Content Footer */}
              <div className="p-6 space-y-4">
                <h3 className="font-sans font-bold text-xl text-[#F5F5F0] group-hover:text-[var(--accent-web)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[#8E8E93] leading-relaxed">
                  {project.tagline}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 font-mono text-[10px] pt-2">
                  {project.techTags.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 bg-[#1A1A1A] border border-[#222] rounded text-[#8E8E93]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-6 pb-4 font-mono text-[11px] text-[var(--accent-web)] font-bold flex justify-between items-center pt-2 border-t border-[#1A1A1A]">
                <span>VIEW CASE STUDY</span>
                <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Web Project Lightbox Modal */}
      <WebModal
        project={selectedWebProject}
        onClose={() => setSelectedWebProject(null)}
      />
    </section>
  );
}
