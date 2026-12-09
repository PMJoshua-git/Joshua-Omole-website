import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Layout from '../components/Layout';
import Button from '../components/Button';
import FadeIn from '../components/FadeIn';
import { Helmet } from 'react-helmet-async';
import { MOTION_EASINGS } from '../utils/motion';
import { useResources } from '../hooks/useResources';
import { ResourcePublic } from '../types/resources';
import ResourceCard from '../components/resources/ResourceCard';
import GetCopyModal from '../components/resources/GetCopyModal';
import { 
  ArrowRight, 
  ArrowUpRight,
  Clock, 
  Zap, 
  Percent, 
  Settings, 
  Layers, 
  Cpu, 
  AlertCircle,
  Mail,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Truck,
  Factory,
  Building2,
  ShoppingBag,
  Store,
  Briefcase,
  Activity,
  Landmark,
  Users,
  Megaphone
} from 'lucide-react';

const HERO_PHRASES = [
  'How Businesses Work',
  'Faster Operations',
  'Smarter Teams',
] as const;

const HERO_PHRASE_INTERVAL_MS = 3400;

const Home: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [expandedTestimonial, setExpandedTestimonial] = React.useState<number | null>(null);
  const [activeBridgeStep, setActiveBridgeStep] = React.useState<number | null>(null);
  const [imageIndex, setImageIndex] = React.useState(0);
  const [heroImageIndex, setHeroImageIndex] = React.useState(0);
  const [selectedResourceModal, setSelectedResourceModal] = React.useState<ResourcePublic | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, HERO_PHRASE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const heroImageSources = [
    "/images/joshua-portrait-cutout.png",
    "/images/joshua-portrait.png",
    "/joshua-portrait.png",
  ];

  const handleHeroImageError = () => {
    if (heroImageIndex < heroImageSources.length - 1) {
      setHeroImageIndex(heroImageIndex + 1);
    } else {
      setHeroImageIndex(-1);
    }
  };

  const imageSources = [
    "/images/joshua-portrait.png",
    "/joshua-portrait.png",
    "/images/joshua-portrait.jpg",
    "/images/joshua-portrait.jpeg",
    "/images/joshua-portrait.webp",
    "/images/joshua-portrait.PNG",
    "/images/joshua-portrait.JPG",
    "/joshua-portrait.jpg",
    "/joshua-portrait.jpeg",
    "/joshua-portrait.webp",
    "/joshua-portrait.PNG",
    "/joshua-portrait.JPG",
  ];

  const handleImageError = () => {
    if (imageIndex < imageSources.length - 1) {
      setImageIndex(imageIndex + 1);
    } else {
      setImageIndex(-1); // Show fallback lettermark professional portrait
    }
  };

  const { resources, loading } = useResources();
  const latestResources = resources
    .filter(r => r.status === 'published')
    .slice(0, 3);

  const industriesMarquee = [
    { name: "SaaS & Tech", icon: <Cpu className="w-3.5 h-3.5" /> },
    { name: "E-Commerce", icon: <ShoppingBag className="w-3.5 h-3.5" /> },
    { name: "Retail", icon: <Store className="w-3.5 h-3.5" /> },
    { name: "Professional Services", icon: <Briefcase className="w-3.5 h-3.5" /> },
    { name: "Healthcare Clinics", icon: <Activity className="w-3.5 h-3.5" /> },
    { name: "Logistics & Supply Chain", icon: <Truck className="w-3.5 h-3.5" /> },
    { name: "Financial Services", icon: <Landmark className="w-3.5 h-3.5" /> },
    { name: "Digital Agencies & Studios", icon: <Layers className="w-3.5 h-3.5" /> },
    { name: "Real Estate", icon: <Building2 className="w-3.5 h-3.5" /> },
    { name: "B2B Agencies", icon: <Users className="w-3.5 h-3.5" /> },
    { name: "B2C Agencies", icon: <Megaphone className="w-3.5 h-3.5" /> }
  ];

  return (
    <>
      <Helmet>
        <title>Joshua Omole | Business Operations and AI Systems Strategist</title>
        <meta name="description" content="Joshua Omole helps growing businesses build operations that are easier to run and easier to scale using systems thinking, automation, and AI." />
        <meta property="og:title" content="Joshua Omole | Business Operations and AI Systems Strategist" />
        <meta property="og:description" content="I help growing businesses build operations that are easier to run and easier to scale." />
        <meta property="og:url" content="https://joshuaomole.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://joshuaomole.com/images/joshua-portrait.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Joshua Omole | Business Operations and AI Systems Strategist" />
        <meta name="twitter:description" content="I help growing businesses build operations that are easier to run and easier to scale." />
        <link rel="canonical" href="https://joshuaomole.com" />
      </Helmet>

      <Layout>
        {/* SECTION 1 — HERO (CENTERED EDITORIAL PORTRAIT HERO) */}
        <section className="relative w-full overflow-hidden bg-sage-bg">
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pt-4 sm:pt-6 lg:pt-5 pb-12 sm:pb-14 lg:pb-0">
            <div className="relative lg:min-h-[640px] xl:min-h-[700px] 2xl:min-h-[740px] flex flex-col justify-between">
              {/* Background Oversized Stacked Name Typography (Directional counter-glide behind portrait) */}
              <div
                aria-hidden="true"
                className="relative z-10 select-none pointer-events-none w-full text-center"
              >
                <motion.span
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.72, delay: 0.04, ease: MOTION_EASINGS.easeOut }}
                  className="block w-full font-serif font-extrabold uppercase text-sage-primary leading-[0.83] tracking-[-0.04em] text-[21.5vw] sm:text-[18.5vw] md:text-[15.2vw] lg:text-[clamp(11rem,19vw,17.25rem)] whitespace-nowrap"
                >
                  JOSHUA
                </motion.span>
                <motion.span
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.72, delay: 0.12, ease: MOTION_EASINGS.easeOut }}
                  className="block w-full font-serif font-extrabold uppercase text-sage-primary leading-[0.83] tracking-[-0.04em] text-[21.5vw] sm:text-[18.5vw] md:text-[15.2vw] lg:text-[clamp(11rem,19vw,17.25rem)] whitespace-nowrap"
                  style={{
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.98) 45%, rgba(0,0,0,0.42) 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.98) 45%, rgba(0,0,0,0.42) 100%)',
                  }}
                >
                  OMOLE
                </motion.span>
              </div>

              {/* Centered Foreground Transparent Portrait (Smooth upward reveal) */}
              <div className="relative z-20 -mt-[30vw] sm:-mt-[175px] md:-mt-[185px] lg:mt-0 lg:absolute lg:left-1/2 lg:-translate-x-[47%] lg:bottom-0 flex justify-center pointer-events-none">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.78, delay: 0.2, ease: MOTION_EASINGS.easeOut }}
                  className="relative w-[82vw] max-w-[350px] sm:w-[385px] sm:max-w-[400px] md:w-[420px] md:max-w-[430px] lg:w-[480px] lg:max-w-none xl:w-[580px] 2xl:w-[620px] aspect-[6/7] translate-x-[3%] lg:translate-x-0"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 74%, transparent 96%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 96%)',
                  }}
                >
                  {heroImageIndex !== -1 ? (
                    <img
                      src={heroImageSources[heroImageIndex]}
                      alt="Joshua Omole — Business Operations and AI Systems Strategist"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-bottom"
                      onError={handleHeroImageError}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-sage-primary font-serif italic font-bold text-7xl">J.O</span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Main Header Text + Two CTAs (Directional left & upward staggered entrance) */}
              <div className="relative z-30 -mt-6 sm:-mt-8 lg:mt-auto lg:pb-10 xl:pb-12 2xl:pb-14 lg:max-w-[325px] xl:max-w-[430px] 2xl:max-w-[470px] text-center lg:text-left">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -18, y: 6 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.28, ease: MOTION_EASINGS.easeOut }}
                >
                  <h1 className="font-serif font-bold text-sage-text leading-[1.12] mb-5 sm:mb-6 tracking-tight">
                    <span className="block text-[25px] min-[412px]:text-[27px] sm:text-4xl lg:text-[26px] xl:text-[31px] 2xl:text-[35px]">
                      Designing Better Systems
                    </span>
                    <span className="block mt-1.5 text-[15.5px] min-[412px]:text-[16.5px] sm:text-[20px] lg:text-[16.5px] xl:text-[18.5px] 2xl:text-[20px]">
                      <span>for </span>
                      <span className="sr-only">How Businesses Work.</span>
                      <span aria-hidden="true" className="inline-block align-baseline">
                        {shouldReduceMotion ? (
                          <span className="inline-block">
                            {HERO_PHRASES[0]}
                            <span className="inline-block align-baseline w-[0.27em] h-[0.27em] ml-[0.09em] bg-sage-primary rounded-none" />
                          </span>
                        ) : (
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={HERO_PHRASES[phraseIndex]}
                              initial={{ opacity: 0, y: 7 }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                transition: {
                                  duration: 0.36,
                                  ease: MOTION_EASINGS.easeOut,
                                },
                              }}
                              exit={{
                                opacity: 0,
                                y: -7,
                                transition: {
                                  duration: 0.26,
                                  ease: MOTION_EASINGS.easeOut,
                                },
                              }}
                              className="inline-block"
                            >
                              {HERO_PHRASES[phraseIndex].split(' ').slice(0, -1).join(' ')}{' '}
                              <span className="whitespace-nowrap">
                                {HERO_PHRASES[phraseIndex].split(' ').slice(-1)[0]}
                                <span className="inline-block align-baseline w-[0.27em] h-[0.27em] ml-[0.09em] bg-sage-primary rounded-none" />
                              </span>
                            </motion.span>
                          </AnimatePresence>
                        )}
                      </span>
                    </span>
                  </h1>
                </motion.div>

                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 items-stretch sm:items-center lg:items-start xl:items-center justify-center lg:justify-start">
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.36, ease: MOTION_EASINGS.easeOut }}
                    className="flex flex-col sm:block"
                  >
                    <Button
                      to="/audit"
                      variant="primary"
                      size="default"
                      magnetic
                      className="group justify-center !rounded-[2px] !px-5 !py-3 text-[14.5px] 2xl:text-[15px] whitespace-nowrap"
                    >
                      <span>Book a Free Clarity Audit</span>
                      <ArrowUpRight className="ml-2 w-4 h-4 transition-transform duration-200 ease-out group-hover:rotate-45 group-focus-visible:rotate-45" />
                    </Button>
                  </motion.div>
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 14, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.44, ease: MOTION_EASINGS.easeOut }}
                    className="flex flex-col sm:block"
                  >
                    <Button
                      to="/business-workflow-fixes"
                      variant="secondary"
                      size="default"
                      className="w-full sm:w-auto justify-center !rounded-[2px] !px-5 !py-3 text-[14.5px] 2xl:text-[15px] whitespace-nowrap"
                    >
                      Fix a workflow
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLEEK INFINITE MARQUEE TICKER — INDUSTRIES SERVED */}
        <section className="border-y border-sage-border/60 bg-sage-surface/40 backdrop-blur-xs py-7 sm:py-8 relative z-10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-5 text-center">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-sage-muted font-medium">
              Industries Served · Systems Thinking &amp; Operational Architecture
            </p>
          </div>

          {/* Marquee Wrapper with left/right linear gradient fade mask */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)'
            }}
          >
            {/* Left Edge Fade Overlay */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-20 bg-gradient-to-r from-sage-bg via-sage-bg/80 to-transparent" />
            
            {/* Right Edge Fade Overlay */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-20 bg-gradient-to-l from-sage-bg via-sage-bg/80 to-transparent" />

            {/* Continuous Seamless Scrolling Track */}
            <div className="animate-marquee-infinite py-1 flex items-center gap-3 sm:gap-4 select-none">
              {/* Primary Loop */}
              <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                {industriesMarquee.map((item, idx) => (
                  <div
                    key={`industry-a-${idx}`}
                    className="group/pill inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-sage-surface border border-sage-border text-sage-text hover:border-sage-primary hover:text-sage-primary hover:bg-sage-surface-2 transition-all duration-200 cursor-default shadow-2xs text-xs sm:text-sm font-medium whitespace-nowrap"
                  >
                    <span className="text-sage-primary group-hover/pill:scale-110 transition-transform duration-200">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>

              {/* Duplicate Loop for Gap-free Infinite Reset */}
              <div className="flex shrink-0 items-center gap-3 sm:gap-4" aria-hidden="true">
                {industriesMarquee.map((item, idx) => (
                  <div
                    key={`industry-b-${idx}`}
                    className="group/pill inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-sage-surface border border-sage-border text-sage-text hover:border-sage-primary hover:text-sage-primary hover:bg-sage-surface-2 transition-all duration-200 cursor-default shadow-2xs text-xs sm:text-sm font-medium whitespace-nowrap"
                  >
                    <span className="text-sage-primary group-hover/pill:scale-110 transition-transform duration-200">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — TESTIMONIALS (ACCORDION STYLE) */}
        <section className="py-24 bg-sage-surface-2 border-t border-b border-sage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-serif text-sage-text mb-4">
                  <span className="sr-only">T</span>
                  <svg
                    viewBox="0 0 44 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="inline-block align-baseline h-[1.06em] w-auto -mb-[0.18em] mr-[0.04em] text-sage-text"
                  >
                    {/* Speech-bubble ring and tail in primary sage */}
                    <path
                      d="M17.6 42L30.8 33.5A16.5 16.5 0 1 0 14.58 34.25"
                      stroke="#55745C"
                      strokeWidth="2.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Slanted T letterform flowing continuously from the bubble */}
                    <path
                      d="M14.58 34.25L19.3 15.2H12.6L13.8 10.5H31.2L30 15.2H24.3L17.6 42"
                      stroke="currentColor"
                      strokeWidth="2.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>estimonials</span>
                </h2>
                <p className="text-lg text-sage-sec max-w-xl">
                  Real operational results from recent client engagements
                </p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 items-start">
              {[
                {
                  title: "Logistics & Resource Orchestration",
                  client: "Michael Chen, COO — AxP Logistics",
                  metric: "15 hrs/wk reclaimed",
                  problem: "Four custom logistics tools operating in completely disconnected silos, causing scheduling bottlenecks and duplicate tracking data.",
                  solution: "Mapped core workflows and designed a unified backend orchestration layer to connect their legacy systems seamlessly.",
                  outcome: "Saved their scheduling team 15 hours per week per member, while eliminating data transcription errors entirely.",
                  quote: "We had custom tools and none of them spoke to each other. Joshua saved our scheduling team 15 hours a week. He understands actual operations as deeply as the technical tools.",
                  metricIcon: <Clock className="w-4 h-4 text-sage-primary" />
                },
                {
                  title: "Client Onboarding Workflow Automation",
                  client: "Sarah Jenkins, CEO — Launch & Scale Digital Agency",
                  metric: "Under 4m onboarding",
                  problem: "Onboarding was a slow, manual process relying on spreadsheets, emails, and manual copy-pasting, creating missed handoffs.",
                  solution: "Rebuilt the entire workflow using lightweight database structures and automated handoff integrations.",
                  outcome: "Client is fully onboarded in under 4 minutes with zero manual entry or copying required.",
                  quote: "Our client onboarding was a mess. Joshua rebuilt the entire flow. Now, a client is fully onboarded in under 4 minutes with zero manual copy-pasting.",
                  metricIcon: <Zap className="w-4 h-4 text-sage-primary" />
                },
                {
                  title: "Automated Order Processing with AI",
                  client: "David Vance, Director of Operations — DVance Manufacturing",
                  metric: "-90% manual entry errors",
                  problem: "A manual order transcription pipeline led to a 12% clerical error rate, causing expensive manufacturer delays.",
                  solution: "Integrated automated order parsing utilizing custom AI pipelines feeding directly into their production database.",
                  outcome: "Cut order entry errors by 90% and freed team members to focus entirely on order delivery and quality control.",
                  quote: "Joshua gave us a production-ready system. He automated order parsing using AI, cutting entry errors by 90%.",
                  metricIcon: <Percent className="w-4 h-4 text-sage-primary" />
                }
              ].map((item, idx) => {
                const isExpanded = expandedTestimonial === idx;
                return (
                  <FadeIn key={idx} delay={idx * 100} className="h-full">
                    <div 
                      onClick={() => {
                        if (!isExpanded) {
                          setExpandedTestimonial(idx);
                        }
                      }}
                      className={`testimonial-accordion-item card-interaction bg-sage-surface rounded-xl border shadow-soft overflow-hidden flex flex-col h-full ${
                        isExpanded
                          ? 'is-expanded border-sage-primary/40 ring-1 ring-sage-primary/20 shadow-md'
                          : 'is-collapsed border-sage-border hover:border-sage-primary/40 cursor-pointer'
                      }`}
                    >
                      <div className="p-8 flex-grow flex flex-col">
                        {/* Metric badge */}
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sage-primary uppercase mb-6 bg-sage-soft border border-sage-border/30 px-3 py-1 rounded-full self-start">
                          {item.metricIcon}
                          <span>{item.metric}</span>
                        </div>

                        {/* Default visible testimonial quote */}
                        <p className="font-serif italic text-sage-text text-base sm:text-lg leading-relaxed mb-6">
                          "{item.quote}"
                        </p>

                        {/* Author name & title with subtle arrow toggle button */}
                        <div 
                          onClick={() => setExpandedTestimonial(prev => prev === idx ? null : idx)}
                          className="flex items-center justify-between border-t border-sage-border pt-4 mt-auto cursor-pointer group/toggle select-none"
                        >
                          <div>
                            <span className="text-xs font-bold text-sage-text block group-hover/toggle:text-sage-primary transition-colors duration-200">{item.client.split(' — ')[0]}</span>
                            <span className="text-[11px] text-sage-muted block">{item.client.split(' — ')[1] || ''}</span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedTestimonial(prev => prev === idx ? null : idx);
                            }}
                            className={`p-2 rounded-full transition-all duration-300 ease-out cursor-pointer active:scale-95 ${
                              isExpanded
                                ? 'bg-sage-primary text-white shadow-xs'
                                : 'bg-sage-surface-2 text-sage-muted group-hover/toggle:text-sage-text group-hover/toggle:bg-sage-soft'
                            }`}
                            aria-expanded={isExpanded}
                            aria-label={isExpanded ? "Collapse case details" : "Expand case details"}
                          >
                            <ChevronDown 
                              className={`w-4 h-4 transition-transform duration-300 ease-out will-change-transform ${
                                isExpanded ? 'rotate-180' : 'rotate-0'
                              }`} 
                            />
                          </button>
                        </div>

                        {/* Accordion Expanded Details with smooth grid height transition */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                            isExpanded ? 'grid-rows-[1fr] opacity-100 mt-5 pt-5 border-t border-sage-border/60' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden space-y-4 text-xs sm:text-sm">
                            <div className="bg-sage-surface-2/60 p-3.5 rounded-lg border border-sage-border/40">
                              <span className="text-[10px] font-bold text-sage-primary uppercase tracking-widest block mb-0.5">Project Scope</span>
                              <h4 className="font-heading font-semibold text-sage-text text-sm">{item.title}</h4>
                            </div>
                            <div>
                              <span className="font-semibold text-sage-text block text-[11px] uppercase tracking-wider mb-1">Problem</span>
                              <p className="text-sage-sec leading-relaxed">{item.problem}</p>
                            </div>
                            <div>
                              <span className="font-semibold text-sage-text block text-[11px] uppercase tracking-wider mb-1">What I Did</span>
                              <p className="text-sage-sec leading-relaxed">{item.solution}</p>
                            </div>
                            <div>
                              <span className="font-semibold text-sage-text block text-[11px] uppercase tracking-wider mb-1">Outcome</span>
                              <p className="text-sage-primary font-medium leading-relaxed">{item.outcome}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Button to="/services" variant="outline" size="large">
                See How I Work <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 3 — PROBLEM RECOGNITION */}
        <section className="py-24 bg-sage-surface-2 border-t border-b border-sage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-4.5xl font-serif text-sage-text leading-[1.15] mb-6 tracking-tight text-wrap-balance">
                  Growth changes the way a business works.
                </h2>
                <p className="text-lg md:text-xl text-sage-sec leading-relaxed">
                  As a business grows, processes that once worked informally can begin creating friction. Systems that were simple at launch become bottlenecks as you try to scale.
                </p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Too much manual work",
                  description: "Your team is spending hours copy-pasting data, compiling reports, and repeating basic administrative tasks that should be automated."
                },
                {
                  title: "Disconnected tools",
                  description: "You have great software platforms, but they operate in complete silos. Information gets lost in the gaps, leading to human errors."
                },
                {
                  title: "Unclear ownership",
                  description: "As operations expand, handoffs between team members begin to break down, and critical tasks quietly fall through the cracks."
                },
                {
                  title: "Slow decision-making",
                  description: "Crucial operational and client data is buried in scattered sheets and separate systems, making it hard to get a single source of truth."
                },
                {
                  title: "Operational bottlenecks",
                  description: "Scaling stalls not because you lack sales, but because your delivery capacity and internal support are stretched to their limits."
                }
              ].map((problem, idx) => (
                <FadeIn key={idx} delay={idx * 100} className="h-full">
                  <div className="bg-sage-surface p-8 rounded-xl border border-sage-border shadow-soft h-full hover:border-sage-primary/30 transition-all duration-300">
                    <div className="w-8 h-8 rounded-full bg-sage-soft flex items-center justify-center text-sage-primary text-sm font-semibold mb-6">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-sage-text mb-3 font-serif">{problem.title}</h3>
                    <p className="text-sage-sec text-sm leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — HOW JOSHUA HELPS */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif text-sage-text mb-6">How I help</h2>
              <p className="text-lg text-sage-sec max-w-xl mx-auto">
                No complex theories. I focus on three practical operational pillars to streamline your day-to-day work.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <FadeIn delay={0} className="h-full">
              <div className="bg-sage-surface p-10 rounded-xl border border-sage-border shadow-soft h-full flex flex-col hover:border-sage-primary/30 transition-all duration-300">
                <div className="w-12 h-12 bg-sage-soft rounded-lg flex items-center justify-center mb-6 text-sage-primary border border-sage-border/30">
                  <Settings className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-sage-text mb-4">Operations & Systems</h3>
                <p className="text-sage-sec text-sm leading-relaxed mb-8 flex-grow">
                  I map and understand your workflows, pinpoint underlying bottlenecks, and redesign how work moves through your business to optimize resources.
                </p>
                <Button to="/services" variant="text" className="justify-start inline-flex items-center text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={100} className="h-full">
              <div className="bg-sage-surface p-10 rounded-xl border border-sage-border shadow-soft h-full flex flex-col hover:border-sage-primary/30 transition-all duration-300">
                <div className="w-12 h-12 bg-sage-soft rounded-lg flex items-center justify-center mb-6 text-sage-primary border border-sage-border/30">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-sage-text mb-4">Technology & Project Oversight</h3>
                <p className="text-sage-sec text-sm leading-relaxed mb-8 flex-grow">
                  I translate business operational requirements into coordinated technical execution, bridging the gap between people, processes, and technical specialists.
                </p>
                <Button to="/services" variant="text" className="justify-start inline-flex items-center text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={200} className="h-full">
              <div className="bg-sage-surface p-10 rounded-xl border border-sage-border shadow-soft h-full flex flex-col hover:border-sage-primary/30 transition-all duration-300">
                <div className="w-12 h-12 bg-sage-soft rounded-lg flex items-center justify-center mb-6 text-sage-primary border border-sage-border/30">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-sage-text mb-4">AI & Automation</h3>
                <p className="text-sage-sec text-sm leading-relaxed mb-8 flex-grow">
                  I introduce AI and modern automation tools only where they genuinely improve efficiency, speed up information flow, and boost decision-making.
                </p>
                <Button to="/services" variant="text" className="justify-start inline-flex items-center text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </section>



        {/* SECTION 5 — APPROACH / BRIDGE */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif text-sage-text mb-6">
                A better system starts before the technology.
              </h2>
              <p className="text-lg text-sage-sec leading-relaxed">
                Most technical implementation projects fail not because of the software, but because the underlying business processes and ownership were never clarified first. I use the **BRIDGE** framework to ensure alignment.
              </p>
            </FadeIn>
          </div>

          {/* Interactive BRIDGE Stage Tracker */}
          <div className="relative mb-8 hidden lg:block">
            <div className="max-w-4xl mx-auto relative px-8">
              {/* Connecting Background Rail */}
              <div className="absolute top-1/2 left-10 right-10 -translate-y-1/2 h-[2px] bg-sage-border/80 z-0" />
              {/* Active Connecting Scrub Line */}
              <div 
                className="absolute top-1/2 left-10 -translate-y-1/2 h-[2px] bg-sage-primary transition-all duration-300 ease-out z-0"
                style={{
                  width: activeBridgeStep !== null 
                    ? `calc(${(activeBridgeStep / 4) * 100}% * 0.9 + 2%)` 
                    : '100%',
                  opacity: activeBridgeStep !== null ? 1 : 0.35
                }}
              />
              {/* Stepper Dots */}
              <div className="relative z-10 flex justify-between items-center">
                {['B', 'R', 'I', 'D', 'G'].map((letter, idx) => {
                  const isActive = activeBridgeStep === idx;
                  const isPassed = activeBridgeStep !== null && activeBridgeStep >= idx;
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => setActiveBridgeStep(idx)}
                      onMouseEnter={() => setActiveBridgeStep(idx)}
                      className={`group flex items-center justify-center w-8 h-8 rounded-full text-xs font-mono font-bold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary ${
                        isActive
                          ? 'bg-sage-primary text-white scale-110 shadow-sm ring-4 ring-sage-primary/15'
                          : isPassed
                            ? 'bg-sage-soft text-sage-primary border border-sage-primary/40'
                            : 'bg-sage-surface text-sage-muted border border-sage-border hover:border-sage-primary hover:text-sage-primary'
                      }`}
                      aria-label={`Focus BRIDGE stage ${letter}`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
            onMouseLeave={() => setActiveBridgeStep(null)}
          >
            {[
              {
                letter: "B",
                name: "Baseline",
                desc: "Understand how the business operates today. Mapped workflows before writing code or choosing software."
              },
              {
                letter: "R",
                name: "Roles",
                desc: "Clarify ownership and responsibilities. Ensure everyone knows exactly what they own in the workflow."
              },
              {
                letter: "I",
                name: "Integrate",
                desc: "Connect people, processes, and technology. Build cohesive pipelines that talk to each other seamlessly."
              },
              {
                letter: "D",
                name: "Deploy",
                desc: "Implement the solution. Live setup backed with extensive staff testing and thorough training handoffs."
              },
              {
                letter: "G",
                name: "Governance",
                desc: "Make sure the system keeps working. Define protocols to prevent operational drift as you scale."
              }
            ].map((step, idx) => {
              const isActive = activeBridgeStep === idx;
              return (
                <FadeIn key={idx} delay={idx * 80} className="h-full">
                  <div 
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveBridgeStep(idx)}
                    onMouseEnter={() => setActiveBridgeStep(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveBridgeStep(idx);
                      }
                    }}
                    className={`p-8 rounded-xl border shadow-soft h-full flex flex-col transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary select-none ${
                      isActive
                        ? 'bg-sage-surface border-sage-primary ring-1 ring-sage-primary/30 -translate-y-1 shadow-md'
                        : 'bg-sage-surface border-sage-border hover:border-sage-primary/40 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className={`text-4xl font-bold font-serif mb-3 transition-colors duration-200 ${
                      isActive ? 'text-sage-primary' : 'text-sage-primary/80'
                    }`}>
                      {step.letter}
                    </div>
                    <h3 className="text-lg font-serif font-bold text-sage-text mb-2 flex items-center justify-between">
                      <span>{step.name}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-sage-primary" aria-hidden="true" />
                      )}
                    </h3>
                    <p className="text-sage-sec text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* SECTION 6 — ABOUT JOSHUA */}
        <section className="py-24 bg-sage-surface-2 border-t border-b border-sage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column Portrait */}
              <div className="lg:col-span-5 relative flex items-center justify-center w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none mx-auto">
                <FadeIn direction="left" className="w-full relative">
                  <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:h-[480px] w-full rounded-[2.5rem] overflow-hidden border border-sage-border shadow-soft bg-sage-surface flex items-center justify-center">
                    {imageIndex !== -1 ? (
                      <img 
                        src={imageSources[imageIndex]} 
                        alt="Joshua Omole — Business Operations and AI Systems Strategist" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top opacity-95 hover:scale-102 transition-transform duration-700"
                        onError={handleImageError}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-sage-primary to-sage-primary-hover flex items-center justify-center">
                        <span className="text-white font-serif italic font-bold text-6xl">J.O</span>
                      </div>
                    )}
                  </div>
                </FadeIn>
              </div>

              {/* Right Column Bio */}
              <div className="lg:col-span-7 relative z-10 text-left">
                <FadeIn direction="up">
                  <h2 className="text-3xl md:text-5xl font-serif text-sage-text leading-tight mb-6">
                    I'm Joshua Omole.
                  </h2>
                  <p className="text-lg font-medium text-sage-primary font-serif italic mb-6">
                    \"The more I worked with technology, the more I realised that many technical problems begin as operational problems.\"
                  </p>
                  <div className="text-sage-sec space-y-4 text-sm leading-relaxed mb-8 max-w-xl">
                    <p>
                      I help small and mid-sized businesses design smarter operations using practical technology, systems thinking, and execution oversight. I translate complex business bottlenecks into coordinated technical blueprints.
                    </p>
                    <p>
                      Rather than pushing specific software, my priority is designing workflows that actually resolve friction and are easily adopted by your team. Whether you need automated pipelines, process redesign, or strategic AI systems oversight, I serve as your direct engineering partner.
                    </p>
                  </div>
                  <Button to="/about" variant="secondary" size="large">
                    About Joshua <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 — RESOURCES */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-serif text-sage-text mb-4">
                  Resources
                </h2>
                <p className="text-lg text-sage-sec max-w-xl">
                  Guides, frameworks, and practical resources on business operations, AI, technology, and execution.
                </p>
              </FadeIn>
            </div>
            <FadeIn>
              <Button to="/resources" variant="outline" size="large">
                Explore Resources <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </FadeIn>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-sage-surface border border-sage-border rounded-xl h-80"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestResources.map((resource) => (
                <FadeIn key={resource.slug} className="h-full">
                  <ResourceCard 
                    resource={resource} 
                    onRequest={(res) => setSelectedResourceModal(res)} 
                  />
                </FadeIn>
              ))}
              {latestResources.length === 0 && (
                <div className="col-span-3 text-center py-12 bg-sage-surface rounded-xl border border-sage-border">
                  <AlertCircle className="w-10 h-10 text-sage-primary/50 mx-auto mb-3" />
                  <p className="text-sage-text font-medium text-sm">Unable to load resources at the moment, Please Check back later</p>
                </div>
              )}
            </div>
          )}

          {/* Micro Newsletter Sign-up */}
          <FadeIn>
            <div className="mt-16 bg-sage-surface border border-sage-border p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sage-soft flex items-center justify-center text-sage-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-sage-text">Join the Operations Newsletter</h3>
                  <p className="text-xs text-sage-sec mt-1">Want essays on scaling systems and technology? No spam, unsubscribe anytime.</p>
                </div>
              </div>
              <Button to="/newsletter" variant="primary" size="small" className="whitespace-nowrap w-full md:w-auto">
                Subscribe to Essays
              </Button>
            </div>
          </FadeIn>
        </section>

        {/* SECTION 8 — FINAL CTA */}
        <section className="py-24 bg-sage-primary text-center px-4 rounded-3xl mx-4 mb-20 text-white shadow-medium relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-sage-primary to-sage-primary-hover opacity-50 pointer-events-none"></div>
          <FadeIn direction="up" className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white mb-6 text-wrap-balance">
              Something in your operation isn't working as well as it should?
            </h2>
            <p className="text-sage-soft opacity-90 mb-10 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Start with a free 30-minute Clarity Audit. We'll identify where the friction is, what needs attention and where technology or AI may actually help.
            </p>
            <Button to="/audit" size="large" className="bg-sage-surface text-sage-primary md:hover:bg-sage-soft hover:scale-102 shadow-sm">
              Book the Free Audit
            </Button>
          </FadeIn>
        </section>

        {/* Resource download modal */}
        {selectedResourceModal && (
          <GetCopyModal
            key={selectedResourceModal.slug}
            resource={selectedResourceModal}
            onClose={() => setSelectedResourceModal(null)}
          />
        )}
      </Layout>
    </>
  );
};

export default Home;
