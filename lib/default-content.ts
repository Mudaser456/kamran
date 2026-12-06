import type { SiteContent } from "./content-types";

/* Default site content. The /admin panel edits and persists this structure. */
export const DEFAULT_CONTENT: SiteContent = {
  settings: {
    siteTitle: "EverestEcom — Digital Solutions, E-Commerce & Web Development",
    siteDescription:
      "EverestEcom helps businesses build, manage, and grow their online presence — marketplace management, Shopify stores, digital marketing, SEO, and modern websites. Grow Your Business. Build Your Brand. Scale Beyond Limits.",
    logoUrl: "/images/logo.png",
    navLinks: [
      { label: "Home", href: "#home" },
      { label: "Projects", href: "#projects" },
      { label: "Services", href: "#services" },
      { label: "Academy", href: "#academy" },
      { label: "About", href: "#about" },
      { label: "FAQ", href: "#faq" },
    ],
  },

  hero: {
    greeting: "Hey there, we're",
    brandName: "EverestEcom",
    titleLines: ["Digital", "Solutions", "Experts"],
    intro:
      "A digital solutions company helping startups, sellers, and established brands build, manage, and grow their online presence — from marketplace management and Shopify stores to digital marketing, SEO, and modern web development.",
    primaryCta: { label: "Get a Quote", href: "#contact" },
    secondaryCta: { label: "View Projects", href: "#projects" },
    image: "/images/hero.png",
    availabilityText: "Available for new projects",
    overlay: {
      logoUrl: "/images/logo.png",
      tagText: "GROW",
      message: "Your Online Business",
    },
  },

  marquee: {
    platforms: [
      "eBay",
      "Amazon",
      "Walmart Marketplace",
      "Shopify",
      "TikTok Shop",
      "Etsy",
      "Daraz",
    ],
  },

  stats: {
    overline: "Proven Track Record",
    title: "Achievement Numbers",
    items: [
      { value: 250, suffix: "+", decimals: 0, label: "Projects Completed" },
      { value: 200, suffix: "+", decimals: 0, label: "Happy Clients" },
      { value: 5, suffix: "", decimals: 1, label: "Average Client Rating" },
      { value: 6, suffix: "+", decimals: 0, label: "Years of Experience" },
    ],
  },

  projects: {
    overline: "Selected Account Results",
    title: "Featured Projects",
    sub: "Real store results from marketplaces we manage and build — reported figures from selected account and store operations.",
    footnote:
      "Figures shown are reported store/account results from selected client projects — not company revenue.",
    items: [
      {
        title: "TikTok Shop — United Kingdom",
        slug: "tiktok-shop-united-kingdom",
        meta: "TikTok Shop Management · Store Operations",
        result: "£45,000+ sales",
        img: "/images/case-tiktok-uk.png",
        alt: "TikTok Shop UK store management",
        overview:
          "Full-service management of a United Kingdom TikTok Shop — day-to-day store operations handled end to end, from product listings and order processing to buyer support, while the client stays focused on sourcing and growth.",
        description:
          "EverestEcom runs the complete operation of this UK TikTok Shop. The work covers store management inside TikTok Seller Center, keeping the product catalog accurate and search-friendly, processing orders, and handling buyer communication on the client's behalf. Under this managed operation the store has generated more than £45,000 in reported sales.",
        purpose:
          "The store owner wanted to grow a serious presence on TikTok Shop without running the store personally. The goal was to hand daily operations to a team that already understands the platform — so products go live faster, orders ship on time, and buyers always get a reliable response.",
        problem:
          "TikTok Shop rewards consistent listing quality, fast fulfilment, and responsive customer service — exactly the tasks that consume a seller's day. Without dedicated operations, listings fall behind, order errors multiply, and account health metrics slip. This engagement removes that bottleneck: the store runs on a managed daily workflow instead of whatever spare hours the owner can find.",
        features: [
          "Complete TikTok Seller Center store management",
          "Product listing creation, optimization, and ongoing catalog upkeep",
          "Daily order processing and fulfilment coordination",
          "Buyer communication and after-sales support",
          "Store health monitoring and issue resolution",
          "Regular reporting on sales and store performance",
        ],
        technologies: [
          "TikTok Seller Center",
          "TikTok Shop Analytics",
          "Product Listing SEO",
          "Order Management Workflows",
          "Customer Support Tooling",
        ],
        development:
          "The engagement began with a full store audit — catalog condition, pricing, and account health inside TikTok Seller Center. From there we rebuilt the listing workflow: titles, descriptions, and product details structured for in-app search, with a review cadence that keeps the catalog current as products change. Orders and buyer messages are handled on a daily schedule, and the client receives structured reports covering sales, orders, and store health.",
        contribution:
          "EverestEcom is responsible for the store's day-to-day operations — listings, order processing, and buyer support — while the client retains ownership of sourcing, pricing decisions, and the TikTok Shop account. All figures shown are reported store results from this account, not company revenue.",
        liveUrl: "",
        githubUrl: "",
      },
      {
        title: "TikTok Shop — United States",
        slug: "tiktok-shop-united-states",
        meta: "TikTok Shop Management · Product Listings",
        result: "$52,659 sales",
        img: "/images/case-tiktok-usa.png",
        alt: "TikTok Shop USA store management",
        overview:
          "Managed operation of a US TikTok Shop built around product listings — a complete, compliant, search-optimized catalog supported by day-to-day store operations.",
        description:
          "This United States TikTok Shop is managed by EverestEcom, with product listings at the heart of the work. We build listings that meet TikTok Shop's content and policy requirements, keep the catalog current as products rotate, and support the store with order processing and customer care. The account has reached $52,659 in reported sales under our management.",
        purpose:
          "The client needed a US TikTok Shop run to platform standards — listings that convert shoppers scrolling the app, and steady operations that keep the account in good standing while the business scales.",
        problem:
          "Weak listings are the most common reason TikTok Shops underperform: missing product details hurt in-app search visibility, non-compliant content risks takedowns, and slow responses to buyers damage account health. We took over listing production and store operations so the catalog stays complete, compliant, and competitive.",
        features: [
          "Product research and catalog planning",
          "Listing creation structured for TikTok in-app search",
          "Policy-compliant titles, descriptions, and product details",
          "Ongoing catalog updates as products change",
          "Order processing and buyer support",
          "Sales and operations reporting",
        ],
        technologies: [
          "TikTok Seller Center",
          "Catalog Management",
          "Product Listing SEO",
          "Order Management Workflows",
          "TikTok Shop Analytics",
        ],
        development:
          "Each listing follows a defined production line: product research, structured listing build, quality and policy review, then publish. A scheduled audit pass catches outdated or underperforming listings and refreshes them. Around the catalog, orders and buyer messages are processed daily, with performance reported back to the client in plain, decision-ready summaries.",
        contribution:
          "EverestEcom owns the listing pipeline and daily store operations. The client selects products and approves pricing; we handle everything required to keep the store listed, compliant, and selling. Reported figures come directly from this account's store results.",
        liveUrl: "",
        githubUrl: "",
      },
      {
        title: "Shopify Store — United States",
        slug: "shopify-store-united-states",
        meta: "Shopify Development · Store Build",
        result: "$29,900 sales",
        img: "/images/case-shopify-usa.png",
        alt: "Shopify USA store development",
        overview:
          "Design, build, and launch of a US Shopify store — a complete e-commerce storefront built from scratch, from theme customization and product setup to payments, shipping, and SEO fundamentals.",
        description:
          "EverestEcom built this Shopify store from the ground up for the US market. The work covered theme customization with a conversion-focused layout, a clean product and collection structure, payment and shipping configuration, and on-page SEO — delivered as a store ready to sell from day one. Since launch, the store has generated $29,900 in reported sales.",
        purpose:
          "The client needed a standalone online store for the US market — a branded storefront independent of marketplaces, with full control over design, customer experience, and data.",
        problem:
          "Marketplace sellers depend on someone else's rules, fees, and algorithms. A Shopify store moves the business onto owned ground — but only if the build is done right: fast pages, clear product presentation, a checkout that works, and SEO in place from the start. This project delivered that foundation in a single, coordinated build.",
        features: [
          "Custom theme customization with a conversion-focused layout",
          "Product and collection structure built for easy browsing",
          "Payment gateway and shipping configuration",
          "On-page SEO and meta structure",
          "Speed and performance optimization",
          "Post-launch support and store management",
        ],
        technologies: [
          "Shopify",
          "Liquid",
          "Theme Customization",
          "Payment & Shipping Setup",
          "On-Page SEO",
          "Shopify Analytics",
        ],
        development:
          "The build followed a fixed sequence: store architecture first, then theme customization to match the brand, then products, collections, payments, and shipping. Before launch we ran a full QA pass across devices — page speed, mobile layout, and the complete checkout flow — so the store went live without loose ends. After launch, EverestEcom continued managing the store as it began generating sales.",
        contribution:
          "EverestEcom delivered the complete build: design implementation, catalog structure, configuration, and launch QA, followed by ongoing store management. The client owns the brand, the products, and the store account; sales figures shown are reported store results.",
        liveUrl: "",
        githubUrl: "",
      },
      {
        title: "Shopify Store — United Kingdom",
        slug: "shopify-store-united-kingdom",
        meta: "Shopify Development · Design & Setup",
        result: "Store Build & Management",
        img: "/images/case-shopify-uk.png",
        alt: "Shopify UK store development",
        overview:
          "A complete Shopify design and setup engagement for a UK brand — storefront design, product architecture, and configuration, followed by ongoing store management after launch.",
        description:
          "For this United Kingdom client, EverestEcom handled the full Shopify setup: a clean, conversion-focused design built on a customized theme, a complete product and collection structure, and payment, shipping, and SEO configuration. Once the store launched, it moved into managed operation, with EverestEcom supporting day-to-day updates and store maintenance.",
        purpose:
          "The business wanted a professional UK storefront that presents the brand properly online — and a team to run it after launch, so the website stays current without adding internal workload.",
        problem:
          "A template-only store looks like everyone else's and rarely converts. And a store nobody maintains goes stale fast. This engagement solves both problems at once: a tailored design and setup that fits the brand, plus continuing management that keeps the store updated, maintained, and supported.",
        features: [
          "Customized theme design matched to the brand",
          "Product and collection architecture",
          "Payment and shipping configuration",
          "SEO fundamentals and site structure",
          "Post-launch store management",
          "Content and product updates on request",
        ],
        technologies: [
          "Shopify",
          "Liquid",
          "Theme Customization",
          "On-Page SEO",
          "Store Management",
        ],
        development:
          "The project ran from a blank store to a live business site: structure and navigation planning, theme customization, product import and collection building, then payments, shipping, and SEO setup. After a final QA pass on desktop and mobile, the store launched and transitioned into a managed-support arrangement covering updates and day-to-day changes.",
        contribution:
          "EverestEcom delivered the entire build and continues to manage the store day to day. The client provides products and brand direction; everything required to design, set up, and run the Shopify store is handled by our team.",
        liveUrl: "",
        githubUrl: "",
      },
      {
        title: "Shopify Store — UAE",
        slug: "shopify-store-uae",
        meta: "Shopify Development · Store Management",
        result: "$5,369 sales",
        img: "/images/case-shopify-uae.png",
        alt: "Shopify UAE store development",
        overview:
          "Shopify development and ongoing store management for a store serving the UAE market — storefront build and setup, followed by continuous management of products, orders, and store content.",
        description:
          "EverestEcom built and now manages this Shopify store for the UAE market. The engagement covered the initial store build — theme customization, product setup, payments, and SEO — and continues with day-to-day management: keeping products and content current, processing orders, and supporting buyers. The store has generated $5,369 in reported sales.",
        purpose:
          "The client wanted a properly built Shopify store for UAE customers and, just as importantly, a team to run it — so the business could sell online without hiring in-house staff for web and store operations.",
        problem:
          "Launching a store is one project; running one is a permanent job. Product pages need updates, orders need processing, and customer questions need answers — every day. Combining the build with managed operations meant the client got a working store and a team to keep it working, from day one.",
        features: [
          "Complete Shopify store build and setup",
          "Theme customization and responsive layout",
          "Product, payment, and shipping configuration",
          "Ongoing product and content management",
          "Order processing support",
          "Sales reporting and store maintenance",
        ],
        technologies: [
          "Shopify",
          "Liquid",
          "Theme Customization",
          "Store Management",
          "On-Page SEO",
        ],
        development:
          "The build phase delivered the storefront: structure, design, products, and configuration, with a mobile and desktop QA pass before launch. In the management phase, the store runs on a steady cycle of catalog updates, order handling, and buyer support, with performance summarized in regular client reports.",
        contribution:
          "EverestEcom delivered the full build and manages the store's ongoing operations. The client owns the brand and product decisions; our team keeps the storefront built, current, and supported. Figures shown are reported store results.",
        liveUrl: "",
        githubUrl: "",
      },
      {
        title: "eBay Store — United States",
        slug: "ebay-store-united-states",
        meta: "eBay Store Management · Listings & Orders",
        result: "$2,306 sales",
        img: "/images/case-ebay-usa.png",
        alt: "eBay USA store management",
        overview:
          "Management of a US eBay store focused on professional listings and reliable order handling — keeping the store organized, policy-compliant, and responsive to buyers.",
        description:
          "EverestEcom manages this United States eBay store, with the work centered on listings and orders. We create and maintain professional, search-optimized listings, keep inventory records current, process orders, and handle buyer communication. The store has generated $2,306 in reported sales under our management.",
        purpose:
          "The seller needed steady, professional management of an eBay store — listings that present products properly and orders that ship smoothly — without spending their own time on store administration.",
        problem:
          "eBay's search rewards complete, well-structured listings and penalizes stores that let them decay. Orders that ship late and unanswered buyer messages quickly erode seller ratings. Handing listings and order workflows to a dedicated team keeps the store competitive and its metrics healthy.",
        features: [
          "Professional listing creation and optimization",
          "Inventory records kept current",
          "Order processing and shipping coordination",
          "Buyer communication and after-sales support",
          "Store organization and category structure",
          "Sales and operations reporting",
        ],
        technologies: [
          "eBay Seller Hub",
          "Listing Optimization",
          "Inventory Management",
          "Order Processing Workflows",
          "eBay Store Analytics",
        ],
        development:
          "We started by reorganizing the store and upgrading its listings — titles, item specifics, and descriptions structured for eBay search. From there the store runs on a managed routine: new listings as inventory arrives, order processing on schedule, and prompt responses to buyer messages, with results reported back to the client.",
        contribution:
          "EverestEcom handles the store's listings and order operations. The client owns the inventory and pricing decisions; we keep the store professional, organized, and responsive. Reported figures come directly from this store's results.",
        liveUrl: "",
        githubUrl: "",
      },
    ],
  },

  services: {
    overline: "What We Do",
    title: "Our Best Services",
    sub: "E-commerce, marketing, and website services under one company — practical, business-focused solutions customized to your requirements.",
    items: [
      {
        icon: "Store",
        title: "E-Commerce Management",
        desc: "Complete store setup and management across eBay, Amazon, Walmart, TikTok Shop, Etsy, and Daraz — product research, listings, orders, and buyer support.",
        includes: [
          "Store setup & configuration on six major marketplaces",
          "Product research, listing creation & optimization",
          "Order processing, inventory updates & buyer support",
        ],
      },
      {
        icon: "Megaphone",
        title: "Digital Marketing",
        desc: "SEO, Google Ads, Meta and TikTok advertising, social media management, and lead generation campaigns that grow traffic, reach, and sales.",
        includes: [
          "SEO & keyword strategy for search visibility",
          "Google Ads, Meta & TikTok advertising campaigns",
          "Social media management & lead generation",
        ],
      },
      {
        icon: "Code2",
        title: "Website Design & Development",
        desc: "Modern, responsive business websites, landing pages, and portfolios — built with HTML, CSS, JavaScript, and modern deployment workflows.",
        includes: [
          "Responsive websites, landing pages & portfolios",
          "Modern HTML, CSS & JavaScript implementation",
          "Deployment, performance & ongoing updates",
        ],
      },
      {
        icon: "ShoppingBag",
        title: "Shopify Development",
        desc: "Premium Shopify stores from scratch — theme customization, conversion-focused layouts, product setup, payments, and speed optimization.",
        includes: [
          "Full store setup & premium theme customization",
          "Product, collection, payment & shipping configuration",
          "Speed optimization & SEO fundamentals",
        ],
      },
      {
        icon: "Headset",
        title: "Virtual Assistant & Support",
        desc: "Reliable e-commerce VA services — product research, data entry, product uploading, order processing, inventory updates, and daily store operations.",
        includes: [
          "Product research & accurate data entry",
          "Product uploading & inventory updates",
          "Order processing & daily store operations",
        ],
      },
      {
        icon: "GraduationCap",
        title: "Training & Academy",
        desc: "Practical, career-focused courses in e-commerce, digital marketing, and web development for students, freelancers, and aspiring entrepreneurs.",
        includes: [
          "Career-focused e-commerce, marketing & web courses",
          "Real-world workflows, tools & hands-on practice",
          "Course outlines & enrollment guidance on request",
        ],
      },
    ],
  },

  whyChoose: {
    overline: "Our Strength",
    title: "Why Choose EverestEcom?",
    items: [
      {
        num: "01",
        title: "Multi-Marketplace Expertise",
        desc: "Hands-on experience across eBay, Amazon, Walmart, Shopify, TikTok Shop, Etsy, and Daraz — international marketplace operations under one roof.",
      },
      {
        num: "02",
        title: "Everything Under One Company",
        desc: "E-commerce, marketing, SEO, and website development combined — so you scale faster with one trusted partner instead of five vendors.",
      },
      {
        num: "03",
        title: "Business-Focused Solutions",
        desc: "Practical, customized strategies built around your business requirements — supporting both startups and established brands.",
      },
      {
        num: "04",
        title: "Skills & Training Opportunities",
        desc: "Aspiring professionals learn real-world e-commerce, marketing, and web skills through EverestEcom Academy courses.",
      },
    ],
    image: "/images/why-choose.png",
    imageAlt: "E-commerce analytics dashboard managed by EverestEcom",
    badgeTitle: "Data-Driven",
    badgeAccent: "Growth",
    badgeSub: "Store audits · Performance monitoring · Reporting",
  },

  video: {
    overline: "Company Showreel",
    title: "See EverestEcom In Action",
    sub: "A quick look at how our team builds, manages, and scales e-commerce businesses across the world's biggest marketplaces.",
    chipLabel: "Showreel",
    videoUrl: "/videos/everestecom-showreel.mp4",
    posterUrl: "/videos/showreel-poster.jpg",
    caption:
      "From marketplace operations and Shopify builds to digital marketing, training, and beyond — one dedicated team for your entire e-commerce journey.",
    ctaLabel: "Start Your Project",
    ctaHref: "#contact",
  },

  founder: {
    overline: "The Vision Behind EverestEcom",
    title: "Meet Our Founder",
    name: "Kamran Ali",
    role: "Founder & CEO",
    bio: "Kamran Ali is an e-commerce entrepreneur and digital solutions professional with experience across international online marketplaces, digital marketing, SEO, and website development. He founded EverestEcom to help businesses establish, manage, and grow their online presence — while creating practical learning opportunities for aspiring entrepreneurs and freelancers.",
    image: "/images/ceo.jpg",
    imageAlt: "Kamran Ali, Founder & CEO of EverestEcom",
    experience: [
      {
        role: "E-Commerce & Marketplace Operations",
        detail: "eBay · Amazon · Walmart · TikTok Shop",
      },
      {
        role: "Shopify Store Development",
        detail: "Store Design · SEO · Optimization",
      },
      {
        role: "Digital Marketing & SEO",
        detail: "SEO · Google Ads · Meta & TikTok Ads",
      },
      {
        role: "Web Design & Development",
        detail: "HTML · CSS · JavaScript · Shopify",
      },
    ],
    mission:
      "To help businesses grow through reliable digital solutions, practical strategies, modern technology, and professional support — while making valuable digital skills accessible to aspiring entrepreneurs and students.",
    vision:
      "To become a trusted international digital solutions partner and a recognized learning platform for e-commerce, marketing, and web development.",
  },

  academy: {
    overline: "Practical Skills. Real Careers.",
    title: "EverestEcom Academy",
    sub: "Career-focused training for beginners, students, freelancers, and aspiring entrepreneurs — built around real-world workflows, not just theory.",
    items: [
      {
        icon: "ShoppingCart",
        title: "eBay Virtual Assistant",
        topics: "Store operations · Product research · Listings · Orders · Support",
      },
      {
        icon: "Package",
        title: "Amazon Virtual Assistant",
        topics: "Seller Central · Product research · Catalog · Account support",
      },
      {
        icon: "Layers",
        title: "Walmart Virtual Assistant",
        topics: "Marketplace intro · Listings · Order workflows · Store support",
      },
      {
        icon: "ShoppingBag",
        title: "Shopify Store Development",
        topics: "Setup · Themes · Products · Apps · Customization",
      },
      {
        icon: "Video",
        title: "TikTok Shop",
        topics: "Account setup · Product selection · Listings · Operations",
      },
      {
        icon: "Megaphone",
        title: "Digital Marketing",
        topics: "SEO · Keywords · Google Ads · Meta & TikTok Ads · Reporting",
      },
      {
        icon: "Code2",
        title: "Web Development",
        topics: "HTML · CSS · JavaScript · Responsive layouts · Deployment",
      },
      {
        icon: "Briefcase",
        title: "Freelancing",
        topics: "Platforms · Profiles · Proposals · Client communication",
      },
      {
        icon: "GraduationCap",
        title: "Complete E-Commerce Business",
        topics: "Business models · Sourcing · Operations · Customer service",
      },
    ],
    feeLabel: "Course Fee",
    fee: "PKR 20,000",
    feeNote:
      "Contact us for course outlines, class schedule, and enrollment details.",
    enrollHref:
      "mailto:support@everestecom.com?subject=EverestEcom%20Academy%20Enrollment",
    enrollLabel: "Enroll Now",
  },

  testimonials: {
    overline: "What Clients Say",
    title: "Clients Review",
    items: [
      {
        icon: "ShoppingBag",
        quote:
          "They set up our Shopify store from scratch — theme, products, payments, everything. The layout is clean, fast, and actually converts visitors into buyers.",
        name: "Shopify Brand Owner",
        origin: "United States",
      },
      {
        icon: "Tag",
        quote:
          "Our eBay listings finally look professional. Product titles and descriptions are fully optimized, and sales picked up within weeks of the rework.",
        name: "eBay Seller",
        origin: "United Kingdom",
      },
      {
        icon: "Zap",
        quote:
          "Managing ads across three platforms used to eat my whole week. Now the campaigns run on schedule and the reports arrive on time, every time.",
        name: "Startup Founder",
        origin: "UAE",
      },
      {
        icon: "Store",
        quote:
          "Product research and supplier coordination handled end-to-end. I approve the selections and ship — the rest of the workflow just works.",
        name: "Amazon Seller",
        origin: "United States",
      },
      {
        icon: "Video",
        quote:
          "The TikTok Shop setup was smooth — account, listings, order flows. Support replies faster than our own in-house team used to.",
        name: "TikTok Shop Seller",
        origin: "United Kingdom",
      },
      {
        icon: "ThumbsUp",
        quote:
          "From the website to SEO to marketplace listings, everything under one roof. It shows in how consistent our brand looks online now.",
        name: "E-Commerce Entrepreneur",
        origin: "International",
      },
    ],
  },

  faq: {
    overline: "Got Questions?",
    title: "FAQ",
    items: [
      {
        q: "What services does EverestEcom provide?",
        a: "We provide complete e-commerce solutions: marketplace store setup and management (eBay, Amazon, Walmart, TikTok Shop, Etsy, Daraz), Shopify store development, digital marketing and SEO, website design and development, and virtual assistant services — plus practical training through EverestEcom Academy.",
      },
      {
        q: "Which online marketplaces do you work with?",
        a: "We manage stores across all major platforms: eBay, Amazon, Walmart Marketplace, Shopify, TikTok Shop, Etsy, and Daraz. That includes store setup, product research, listing optimization, order processing, inventory management, and customer support.",
      },
      {
        q: "Can you build and manage a Shopify store from scratch?",
        a: "Yes. We handle Shopify stores end-to-end: setup from scratch, premium theme design and customization, product and collection setup, payment and shipping configuration, app integrations, SEO, and ongoing maintenance.",
      },
      {
        q: "How much does a course at EverestEcom Academy cost?",
        a: "Each course — from eBay and Amazon virtual assistant training to digital marketing, web development, and freelancing — has a standard fee of PKR 20,000. Contact us for course outlines, class schedules, and enrollment details.",
      },
      {
        q: "Do you work with international clients and businesses?",
        a: "Yes. EverestEcom serves local and international businesses, entrepreneurs, startups, freelancers, and students. Our marketplace experience covers the US, UK, UAE, and other international markets.",
      },
      {
        q: "How do I get started with EverestEcom?",
        a: "Reach out via email at support@everestecom.com or message us on Instagram @everestecom.official. Tell us about your business and goals, and we'll recommend the right mix of services for you.",
      },
    ],
  },

  cta: {
    overline: "Ready When You Are",
    line1: "Let's Work Together",
    line2: "And Grow Your Business",
    accentWord: "Grow",
    buttonLabel: "Contact Now",
    buttonHref:
      "mailto:support@everestecom.com?subject=Project%20Inquiry%20—%20EverestEcom",
    contactLine: "support@everestecom.com · @everestecom.official",
  },

  footer: {
    description:
      "Digital solutions and e-commerce services — helping businesses build, manage, and grow their online presence.",
    email: "support@everestecom.com",
    instagram: "@everestecom.official",
    instagramUrl: "https://instagram.com/everestecom.official",
    website: "everestecom-website.vercel.app",
    websiteUrl: "https://everestecom-website.vercel.app/",
    taglineA: "Grow Your Business. Build Your Brand.",
    taglineB: "Scale Beyond Limits.",
    columns: [
      {
        title: "Main",
        links: [
          { label: "Home", href: "#home" },
          { label: "Projects", href: "#projects" },
          { label: "Services", href: "#services" },
          { label: "About", href: "#about" },
        ],
      },
      {
        title: "Services",
        links: [
          { label: "E-Commerce Management", href: "#services" },
          { label: "Digital Marketing", href: "#services" },
          { label: "Web Development", href: "#services" },
          { label: "Shopify Development", href: "#services" },
          { label: "Virtual Assistant", href: "#services" },
        ],
      },
      {
        title: "Academy",
        links: [
          { label: "Courses", href: "#academy" },
          { label: "Enrollment", href: "#academy" },
          { label: "FAQ", href: "#faq" },
          { label: "Contact", href: "#contact" },
        ],
      },
    ],
  },
};
