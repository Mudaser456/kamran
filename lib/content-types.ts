/* Site content schema — shared between server and admin client.
 * Every field here is editable in the /admin panel. */

export interface CtaRef {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroContent {
  greeting: string;
  brandName: string;
  titleLines: string[];
  intro: string;
  primaryCta: CtaRef;
  secondaryCta: CtaRef;
  image: string;
  availabilityText: string;
  overlay: {
    logoUrl: string;
    tagText: string;
    message: string;
  };
}

export interface StatItem {
  value: number;
  suffix: string;
  decimals: number;
  label: string;
}

export interface StatsContent {
  overline: string;
  title: string;
  items: StatItem[];
}

export interface ProjectItem {
  title: string;
  /* URL segment for the /projects/[slug] detail page (auto-derived from
   * the title when empty, e.g. "TikTok Shop — UK" → "tiktok-shop-uk") */
  slug: string;
  meta: string;
  result: string;
  img: string;
  alt: string;
  /* ---- detail page content (shown at /projects/[slug]) ---- */
  overview: string;
  description: string;
  purpose: string;
  problem: string;
  features: string[];
  technologies: string[];
  development: string;
  contribution: string;
  /* Optional external links — leave empty to hide the buttons (never invent) */
  liveUrl: string;
  githubUrl: string;
}

export interface ProjectsContent {
  overline: string;
  title: string;
  sub: string;
  footnote: string;
  items: ProjectItem[];
}

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
  /* "What's included" bullet list shown inside the card */
  includes: string[];
}

export interface ServicesContent {
  overline: string;
  title: string;
  sub: string;
  items: ServiceItem[];
}

export interface WhyItem {
  num: string;
  title: string;
  desc: string;
}

export interface WhyChooseContent {
  overline: string;
  title: string;
  items: WhyItem[];
  image: string;
  imageAlt: string;
  badgeTitle: string;
  badgeAccent: string;
  badgeSub: string;
}

export interface VideoContent {
  overline: string;
  title: string;
  sub: string;
  chipLabel: string;
  videoUrl: string;
  posterUrl: string;
  caption: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ExperienceItem {
  role: string;
  detail: string;
}

export interface FounderContent {
  overline: string;
  title: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
  experience: ExperienceItem[];
  mission: string;
  vision: string;
}

export interface CourseItem {
  icon: string;
  title: string;
  topics: string;
}

export interface AcademyContent {
  overline: string;
  title: string;
  sub: string;
  items: CourseItem[];
  feeLabel: string;
  fee: string;
  feeNote: string;
  enrollHref: string;
  enrollLabel: string;
}

export interface TestimonialItem {
  icon: string;
  quote: string;
  name: string;
  origin: string;
}

export interface TestimonialsContent {
  overline: string;
  title: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqContent {
  overline: string;
  title: string;
  items: FaqItem[];
}

export interface CtaContent {
  overline: string;
  line1: string;
  line2: string;
  accentWord: string;
  buttonLabel: string;
  buttonHref: string;
  contactLine: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterContent {
  description: string;
  email: string;
  instagram: string;
  instagramUrl: string;
  website: string;
  websiteUrl: string;
  taglineA: string;
  taglineB: string;
  columns: FooterColumn[];
}

export interface SettingsContent {
  siteTitle: string;
  siteDescription: string;
  logoUrl: string;
  navLinks: NavLink[];
}

export interface SiteContent {
  settings: SettingsContent;
  hero: HeroContent;
  marquee: { platforms: string[] };
  stats: StatsContent;
  projects: ProjectsContent;
  services: ServicesContent;
  whyChoose: WhyChooseContent;
  video: VideoContent;
  founder: FounderContent;
  academy: AcademyContent;
  testimonials: TestimonialsContent;
  faq: FaqContent;
  cta: CtaContent;
  footer: FooterContent;
}
