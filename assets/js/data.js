/**
 * PORTFOLIO CONTENT CONFIGURATION — ANANYA DUTTA
 * -----------------------------------------------------------------------------
 * Edit this file to update your contact links, case studies, screenshots,
 * work experience dates/descriptions, and client testimonials without touching
 * the HTML structure.
 *
 * IMPORTANT: Only add verified campaign screenshots, real metrics, actual dates,
 * and genuine client testimonials.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ananya Dutta",
    primaryTitle: "Digital Marketing Specialist | Meta Ads & Google Ads Expert",
    secondaryTitle: "WordPress Developer",
    location: "Chattogram, Bangladesh",
    photo: "assets/images/ananya-dutta.jpg",
    availabilityText: "Accepting New Ads Clients"
  },

  /**
   * Contact details — update email and instagram URL once ready.
   * - email: e.g. "hello@yourdomain.com"
   * - whatsappNumber: digits only with country code
   * - facebook: full profile or page URL
   * - instagram: full Instagram profile URL
   */
  contact: {
    email: "dattaananya601@gmail.com",
    whatsappNumber: "8801882247406",
    whatsappDisplay: "+880 1882-247406",
    facebook: "https://www.facebook.com/share/1AHZwq2xm1/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/dattaananya601?lqvp=ejdvdTM2amtxYXo0&utm_source=qr",
    instagramDisplay: "@dattaananya601",
    endpoint: "contact.php"
  },

  /**
   * Interactive Meta Ads Campaign Framework tabs
   * Explains your structured approach without claiming fake results.
   */
  metaFunnel: {
    leadgen: {
      badge: "Objective: Lead Generation",
      title: "Capture Qualified Inquiries Directly on Meta or Your Website",
      description:
        "Structured Facebook & Instagram lead campaigns designed to attract high-intent prospects through clear messaging, audience filtering, and streamlined lead forms or landing pages.",
      steps: [
        { label: "Audience Research", detail: "Location, interests, demographics & buyer intent mapping" },
        { label: "Creative & Copy Alignment", detail: "Scroll-stopping visuals paired with clear offer messaging" },
        { label: "Lead Form / Landing Flow", detail: "Friction-free Meta Instant Forms or WordPress landing pages" },
        { label: "Monitoring & Optimization", detail: "Ongoing review of placements, frequency & lead quality" }
      ],
      placements: ["Facebook Feed", "Instagram Feed", "Stories & Reels", "Instant Forms"]
    },
    awareness: {
      badge: "Objective: Reach & Discovery",
      title: "Build Local & Brand Visibility with the Right Audience",
      description:
        "Introduce your business, services, or offers to relevant people in your target location or niche before asking them to convert.",
      steps: [
        { label: "Market Segmentation", detail: "Geo-targeting and niche interest grouping for local & online brands" },
        { label: "Format Selection", detail: "Video, carousel, and static creative variations tailored per placement" },
        { label: "Frequency Control", detail: "Balanced delivery to maintain visibility without ad fatigue" },
        { label: "Audience Warm-Up", detail: "Feeding engaged viewers into downstream retargeting audiences" }
      ],
      placements: ["Facebook Feed", "Instagram Reels", "Stories", "Explore"]
    },
    retargeting: {
      badge: "Objective: Retargeting",
      title: "Re-Engage Warm Prospects Who Already Know Your Business",
      description:
        "Follow up with website visitors, social engagers, and past leads using tailored reminder ads to keep your brand top of mind.",
      steps: [
        { label: "Custom Audiences", detail: "Segmented groups built from page engagement & website activity" },
        { label: "Message Sequencing", detail: "Addressing common questions, service details, and next steps" },
        { label: "Exclusions Setup", detail: "Excluding already converted contacts to keep delivery focused" },
        { label: "Continuous Refinement", detail: "Reviewing delivery windows and creative freshness regularly" }
      ],
      placements: ["Cross-Platform Feed", "Stories", "Video Retargeting", "Messenger / WhatsApp"]
    }
  },

  /**
   * Editable Advertising Portfolio & Case Studies
   * Replace `screenshot` with a path like "assets/images/campaigns/meta-1.png"
   * and update `performance` ONLY with real, verified campaign data.
   */
  caseStudies: [
    {
      id: "meta-local-leadgen",
      category: "meta",
      tags: ["Meta Ads", "Lead Generation"],
      platform: "Meta Ads Manager",
      title: "Meta Ads Lead Generation — Local Service Business",
      clientType: "Campaign Blueprint · Local Service",
      objective: "Lead Generation (Facebook & Instagram)",
      audience: "Geo-targeted local prospects segmented by service intent, demographics, and warm engagement.",
      strategy:
        "Dedicated campaign structure separating cold prospecting from warm retargeting, paired with localized ad messaging and a clear inquiry path.",
      performanceLabel: "Verified Performance",
      performanceValue: "Illustrative UI preview — add verified client metrics in data.js",
      description:
        "Clean Meta Ads Manager workspace preview illustrating how a lead generation campaign is structured across active ad sets, delivery status, and lead review.",
      screenshot: "assets/images/campaigns/meta-local-leadgen.jpg",
      screenshotPlaceholderTitle: "Meta Ads Campaign Screenshot Slot",
      screenshotPlaceholderHint: "Replace image inside assets/images/campaigns/",
      deliverables: [
        "Facebook & Instagram campaign setup",
        "Audience research & custom targeting",
        "Lead form / inquiry flow structure",
        "Ongoing monitoring & optimization"
      ]
    },
    {
      id: "meta-home-renovation",
      category: "meta",
      tags: ["Meta Ads", "Lead Generation"],
      platform: "Meta Ads Manager",
      title: "Facebook & Instagram Campaign — Home Renovation",
      clientType: "Campaign Blueprint · Home Renovation",
      objective: "Service Inquiries & Local Reach",
      audience: "Homeowners within the target service area interested in kitchen, bath, and interior remodeling.",
      strategy:
        "Visual-first ad campaign highlighting renovation services, clear calls to action, and structured follow-up targeting for engaged users.",
      performanceLabel: "Verified Performance",
      performanceValue: "Illustrative UI preview — add verified client metrics in data.js",
      description:
        "Creative placement preview demonstrating coordinated Facebook and Instagram feed ads paired with structured audience targeting rings.",
      screenshot: "assets/images/campaigns/meta-home-renovation.jpg",
      screenshotPlaceholderTitle: "Meta Ads Dashboard / Creative Slot",
      screenshotPlaceholderHint: "Replace with anonymized real campaign snapshot",
      deliverables: [
        "Campaign architecture & ad set setup",
        "Local audience segmentation",
        "Retargeting audience configuration",
        "Creative direction & performance review"
      ]
    },
    {
      id: "google-search-local",
      category: "google",
      tags: ["Google Ads", "Lead Generation"],
      platform: "Google Ads",
      title: "Google Search Ads — High-Intent Lead Capture",
      clientType: "Campaign Blueprint · Search Campaign",
      objective: "Search Traffic & Conversion Tracking",
      audience: "Active Google searchers looking for specific services using commercial-intent and exact/phrase keywords.",
      strategy:
        "Intent-driven Google Search campaign organized around tightly themed ad groups, relevant ad copy, and clean conversion tracking.",
      performanceLabel: "Verified Performance",
      performanceValue: "Illustrative UI preview — add verified client metrics in data.js",
      description:
        "Google Ads dashboard preview highlighting keyword groups, match types, active ad status, and live Search Ad preview layout with redacted numeric slots.",
      screenshot: "assets/images/campaigns/google-search-local.jpg",
      screenshotPlaceholderTitle: "Google Ads Dashboard Screenshot Slot",
      screenshotPlaceholderHint: "Replace image inside assets/images/campaigns/",
      deliverables: [
        "Keyword research & match-type planning",
        "Google Search campaign setup",
        "Conversion tracking setup",
        "Bid & search term optimization"
      ]
    },
    {
      id: "google-business-growth",
      category: "google",
      tags: ["Google Ads"],
      platform: "Google Ads",
      title: "Google Search Tracking — Conversion Setup & Monitoring",
      clientType: "Campaign Blueprint · Tracking & Optimization",
      objective: "Clean Conversion Attribution",
      audience: "High-intent search traffic monitored from ad impression through landing page visit and inquiry action.",
      strategy:
        "Structured tracking workflow connecting search tags, UTM auto-tagging, and event verification so optimization relies on real inquiries.",
      performanceLabel: "Verified Performance",
      performanceValue: "Illustrative UI preview — add verified client metrics in data.js",
      description:
        "Visual preview of a conversion funnel and tag setup structure covering Google Ads tags, attribution flow, and event health checks.",
      screenshot: "assets/images/campaigns/google-business-growth.jpg",
      screenshotPlaceholderTitle: "Google Search Performance Slot",
      screenshotPlaceholderHint: "Blur private account IDs before publishing",
      deliverables: [
        "Search term audit & cleanup",
        "Ad copy testing structure",
        "Conversion event verification",
        "Weekly performance monitoring"
      ]
    },
    {
      id: "meta-retargeting-ecom",
      category: "meta",
      tags: ["Meta Ads"],
      platform: "Meta Ads Manager",
      title: "Meta Retargeting Structure — E-Commerce / Online Store",
      clientType: "Campaign Blueprint · E-Commerce Brand",
      objective: "Re-Engagement & Consideration",
      audience: "Website visitors, social engagers, video viewers, and catalog browsers organized into custom audience windows.",
      strategy:
        "Custom audience retargeting campaign designed to reconnect with warm browsers and guide them back to key product or inquiry pages.",
      performanceLabel: "Verified Performance",
      performanceValue: "Illustrative UI preview — add verified client metrics in data.js",
      description:
        "Full retargeting architecture preview showing how awareness and engagement triggers flow into Instagram Stories and custom audience ads.",
      screenshot: "assets/images/campaigns/meta-retargeting-ecom.jpg",
      screenshotPlaceholderTitle: "Meta Retargeting Screenshot Slot",
      screenshotPlaceholderHint: "Replace with real Ads Manager preview",
      deliverables: [
        "Custom audience setup",
        "Retargeting ad set structure",
        "Frequency & placement review",
        "Ongoing campaign optimization"
      ]
    },
    {
      id: "full-funnel-landing",
      category: "leadgen",
      tags: ["Meta Ads", "Google Ads", "Lead Generation"],
      platform: "Paid Ads + WordPress",
      title: "Integrated Paid Ads & Landing Page Flow",
      clientType: "Campaign Blueprint · Ads + Web Support",
      objective: "End-to-End Lead Capture Readiness",
      audience: "Mobile and desktop prospects clicking from paid social or search ads onto a conversion-focused landing page.",
      strategy:
        "Combining audience-targeted paid ads with a clean, responsive WordPress landing page built for fast mobile browsing and reliable conversion tracking.",
      performanceLabel: "Verified Performance",
      performanceValue: "Illustrative UI preview — add verified client metrics in data.js",
      description:
        "Showcase visual illustrating how targeted paid social creative connects directly to a responsive WordPress lead capture page across desktop and mobile.",
      screenshot: "assets/images/campaigns/full-funnel-landing.jpg",
      screenshotPlaceholderTitle: "Campaign + Landing Page Preview Slot",
      screenshotPlaceholderHint: "Replace with real ad & landing page screenshot",
      deliverables: [
        "Campaign & tracking alignment",
        "Responsive landing page layout",
        "Inquiry form & event setup",
        "Post-launch monitoring"
      ]
    }
  ],

  /**
   * Work Experience Timeline — all roles & detailed descriptions are editable.
   * No dates or unverified accomplishments are invented.
   */
  experience: [
    {
      role: "Digital Marketing & Website Experience",
      organization: "Sajgoch",
      badge: "Bangladeshi Website",
      description:
        "Experience working with Sajgoch, a Bangladeshi website. Customize this summary with your exact role, daily responsibilities, and verified contributions.",
      highlights: [
        "Add specific responsibility or campaign focus area",
        "Add website, content, or digital marketing tasks handled",
        "Optional: Add verified milestone (only if factual)"
      ]
    },
    {
      role: "Freelance Digital Marketing Specialist & Web Developer",
      organization: "Independent Freelance Projects",
      badge: "Freelance",
      description:
        "Supporting businesses through paid advertising setup, audience research, campaign management, and responsive WordPress website development.",
      highlights: [
        "Meta Ads (Facebook & Instagram) campaign setup and management",
        "Google Ads search setup, keyword research, and monitoring",
        "WordPress website customization and responsive design support"
      ]
    },
    {
      role: "Digital Advertising & Lead Support",
      organization: "Home Renovation Business Projects",
      badge: "Freelance Niche",
      description:
        "Freelance project experience supporting home renovation businesses with targeted digital advertising and online presence. Update with project specifics as needed.",
      highlights: [
        "Local audience targeting tailored for renovation inquiries",
        "Campaign monitoring and practical message refinement",
        "Add verified deliverables completed"
      ]
    },
    {
      role: "Local Service Marketing & Web Support",
      organization: "Local Service Business Projects",
      badge: "Freelance Niche",
      description:
        "Working with local service businesses to reach nearby customers through structured paid campaigns and mobile-friendly website solutions.",
      highlights: [
        "Location-based targeting and lead generation campaign setup",
        "Clear client communication and goal alignment",
        "Technical website and inquiry-flow troubleshooting"
      ]
    }
  ],

  /**
   * Client & Project Highlights — Honest summaries, zero fabricated reviews.
   * When you receive a real, approved quote from a client, set `isQuote: true`
   * and replace `quote` with their exact words.
   */
  testimonials: [
    {
      status: "Bangladesh · E-Commerce",
      isQuote: false,
      quote:
        "Hands-on digital marketing and website support experience with Sajgoch, a Bangladeshi online platform—focusing on product visibility, relevant audience targeting, and responsive web updates for local online shoppers.",
      name: "Sajgoch",
      role: "Bangladeshi Beauty & Lifestyle Website",
      service: "Meta Ads & Web Support"
    },
    {
      status: "Bangladesh · Beauty & Apparel",
      isQuote: false,
      quote:
        "Structured Facebook and Instagram ad workflows designed for Bangladeshi online sellers of beauty products, skincare, and clothing—connecting clear product creatives with Messenger, WhatsApp, and website inquiries.",
      name: "Online Beauty & Clothing Sellers",
      role: "Bangladeshi E-Commerce & F-Commerce",
      service: "Facebook & Instagram Ads"
    },
    {
      status: "Freelance · Lead Generation",
      isQuote: false,
      quote:
        "Goal-focused Meta Ads, Google Search Ads, and WordPress landing page support for local service and home renovation businesses—prioritizing relevant local reach, clean tracking setup, and transparent communication.",
      name: "Local Service & Renovation Projects",
      role: "Small Business & Service Clients",
      service: "Google Ads & WordPress"
    }
  ]
};
