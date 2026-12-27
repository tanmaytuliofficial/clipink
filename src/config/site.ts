export type AudienceKey = "creators" | "podcasters" | "brands";

export interface ClipItem {
  id: string;
  label: string;
  title: string;
  category: AudienceKey;
  platform: "TIKTOK" | "REELS" | "SHORTS";
  duration: string;
  accent: "acid" | "pink" | "paper";
  /**
   * Drop a real MP4/WebM URL (e.g. "/clips/demo-1.mp4") here when ready.
   * Leave empty to render the animated kinetic placeholder frame.
   */
  videoSrc?: string;
  /** Optional poster image URL for lazy-loaded videos. */
  posterSrc?: string;
  /** Visual placeholder pattern variant used when videoSrc is omitted. */
  pattern: "waveform" | "grid" | "split" | "stripes" | "rings" | "type";
  placeholderNote: string;
}

export interface ServiceItem {
  id: AudienceKey;
  badge: string;
  title: string;
  tagline: string;
  deliverables: string[];
  accent: "acid" | "pink" | "paper";
  tiltClass: string;
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * ============================================================================
 * CLIPINK — SINGLE SOURCE OF TRUTH CONFIG
 * Edit copy, links, socials, clip URLs, rates, and form endpoints here.
 * All sample numbers and demo flags are clearly marked as placeholders.
 * ============================================================================
 */
export const SITE_CONFIG = {
  brand: {
    name: "CLIPINK",
    tagline: "Short-form distribution for creators, podcasters, and brands.",
    email: "hello@clipink.placeholder",
    location: "[CITY / REMOTE PLACEHOLDER]",
    domain: "https://clipink.placeholder",
    copyrightYear: 2026,
    statusLabel: "ACCEPTING BRIEF REQUESTS",
  },

  /**
   * Optional webhook / API endpoints for forms.
   * Keep null to run in clearly labelled [DEMO MODE] (no external request).
   */
  forms: {
    clientInquiryEndpoint: null as string | null,
    clipperApplicationEndpoint: null as string | null,
  },

  links: {
    nav: [
      { label: "Problem", href: "#problem" },
      { label: "Process", href: "#how-it-works" },
      { label: "Services", href: "#services" },
      { label: "Clips", href: "#showcase" },
      { label: "Estimate", href: "#calculator" },
      { label: "FAQ", href: "#faq" },
    ],
    socials: [
      { label: "TikTok", href: "#placeholder-tiktok", handle: "@clipink [placeholder]" },
      { label: "Instagram", href: "#placeholder-instagram", handle: "@clipink [placeholder]" },
      { label: "YouTube", href: "#placeholder-youtube", handle: "@clipink [placeholder]" },
      { label: "X / Twitter", href: "#placeholder-x", handle: "@clipink [placeholder]" },
    ],
    legal: [
      { label: "Terms [placeholder]", href: "#placeholder-terms" },
      { label: "Privacy [placeholder]", href: "#placeholder-privacy" },
    ],
  },

  loader: {
    eyebrow: "LOADING FEED",
    label: "CLIPINK",
    durationMs: 1050,
  },

  hero: {
    badge: "9:16 DISTRIBUTION AGENCY",
    headlineLines: ["YOUR", "CONTENT.", "EVERYWHERE."],
    subcopy:
      "You film one long video. We turn it into scroll-stopping shorts and flood Reels, Shorts, and TikTok through a network of clippers.",
    primaryCta: "Get Clipped",
    secondaryCta: "Become a Clipper",
    metaNote: "PLACEHOLDER REELS SHOWN • SWAP VIDEO URLS IN CONFIG",
    floatingTags: ["REELS", "SHORTS", "TIKTOK"],
  },

  marquee: {
    items: ["REELS", "SHORTS", "TIKTOK", "VIRAL", "CLIPPED", "EVERYWHERE"],
    secondaryItems: ["1 VIDEO IN", "30 CUTS OUT", "ZERO DEAD AIR", "BUILT FOR 9:16"],
  },

  problem: {
    eyebrow: "THE PROBLEM",
    beforeHeadline: "ONE LONG VIDEO. STALLED.",
    beforeSub:
      "You spent hours recording, editing, and uploading. Then the feed moved on in ten minutes.",
    deadCardBadge: "16:9 UPLOAD",
    deadCardStatus: "NO REACH • STALLED",
    deadCardCaption: "PLACEHOLDER EXAMPLE — NO REAL METRICS",
    cutBanner: "SLICE • REFRAME • CAPTION • DISTRIBUTE",
    afterHeadline: "1 VIDEO → 30 CLIPS",
    afterSub:
      "Every tangent, hot take, and hook gets cut vertical and pushed across feeds simultaneously.",
    totalClips: 30,
    scrollHint: "SCROLL TO EXPLODE",
  },

  howItWorks: {
    eyebrow: "HOW IT WORKS",
    headline: "FOUR STEPS. ZERO FRICTION.",
    subcopy: "No bloated retainers or awkward agency calls. Just raw footage in and clips out.",
    steps: [
      {
        num: "01",
        title: "DROP YOUR VIDEO",
        desc: "Send a YouTube link, podcast episode, livestream VOD, or raw drive folder.",
        tag: "INPUT",
        accent: "acid" as const,
      },
      {
        num: "02",
        title: "WE CLIP",
        desc: "Editors pull the sharpest hooks, cut dead air, reframe to 9:16, and burn clean captions.",
        tag: "CUTTING",
        accent: "pink" as const,
      },
      {
        num: "03",
        title: "CLIPPERS POST",
        desc: "Approved clippers publish native edits across TikTok, Reels, and Shorts using your brief.",
        tag: "NETWORK",
        accent: "paper" as const,
      },
      {
        num: "04",
        title: "VIEWS STACK UP",
        desc: "One upload turns into dozens of shots at the algorithm. Track links from one clean sheet.",
        tag: "REACH",
        accent: "acid" as const,
      },
    ],
  },

  services: {
    eyebrow: "WHO IT'S FOR",
    headline: "PICK YOUR LANE.",
    subcopy: "Tailored clipping pipelines whether you shoot solo, run a show, or market a product.",
    items: [
      {
        id: "creators",
        badge: "FOR CREATORS",
        title: "CREATORS",
        tagline: "Turn streams, vlogs, and deep dives into a daily feed without living inside Premiere.",
        deliverables: [
          "Hook-first vertical cuts with native pacing",
          "Brand-matched captions & dynamic framing",
          "Multi-platform distribution across clippers",
          "Fast batch turnarounds from each upload",
        ],
        accent: "acid",
        tiltClass: "md:-rotate-2",
        ctaLabel: "Clip my channel",
      },
      {
        id: "podcasters",
        badge: "FOR SHOWS",
        title: "PODCASTERS",
        tagline: "Every 90-minute episode hides a month of clips. We mine the moments people replay.",
        deliverables: [
          "Guest soundbites, debates & story arcs",
          "Multi-cam speaker switching for 9:16",
          "Episode titles & posting hook notes",
          "Organized clip library ready to push",
        ],
        accent: "pink",
        tiltClass: "md:rotate-1.5",
        ctaLabel: "Clip my podcast",
      },
      {
        id: "brands",
        badge: "FOR BRANDS",
        title: "BRANDS",
        tagline: "Show up in feeds like a creator, not a skippable ad. Founder clips, demos, and launches.",
        deliverables: [
          "Founder talk tracks & launch highlights",
          "UGC-style pacing built for sound-off scrolling",
          "Clear campaign guidelines & review loop",
          "Clipper brief management & link tracking",
        ],
        accent: "paper",
        tiltClass: "md:-rotate-1",
        ctaLabel: "Launch a campaign",
      },
    ] satisfies ServiceItem[],
  },

  showcase: {
    eyebrow: "CLIP SHOWCASE",
    headline: "BUILT FOR THE SCROLL.",
    subcopy:
      "Drag horizontally or use the arrows. These slots ship as [PLACEHOLDER CLIP] previews — drop real MP4/WebM URLs into src/config/site.ts.",
    dragHint: "DRAG TO EXPLORE",
    clips: [
      {
        id: "clip-01",
        label: "[PLACEHOLDER CLIP 01]",
        title: "Cold Open Hook Cut",
        category: "creators",
        platform: "TIKTOK",
        duration: "0:24",
        accent: "acid",
        pattern: "type",
        placeholderNote: "Swap videoSrc in site.ts",
      },
      {
        id: "clip-02",
        label: "[PLACEHOLDER CLIP 02]",
        title: "Two-Host Debate Snippet",
        category: "podcasters",
        platform: "REELS",
        duration: "0:41",
        accent: "pink",
        pattern: "split",
        placeholderNote: "Swap videoSrc in site.ts",
      },
      {
        id: "clip-03",
        label: "[PLACEHOLDER CLIP 03]",
        title: "Founder Launch Teaser",
        category: "brands",
        platform: "SHORTS",
        duration: "0:19",
        accent: "paper",
        pattern: "grid",
        placeholderNote: "Swap videoSrc in site.ts",
      },
      {
        id: "clip-04",
        label: "[PLACEHOLDER CLIP 04]",
        title: "High-Tempo Q&A Cut",
        category: "creators",
        platform: "REELS",
        duration: "0:32",
        accent: "pink",
        pattern: "waveform",
        placeholderNote: "Swap videoSrc in site.ts",
      },
      {
        id: "clip-05",
        label: "[PLACEHOLDER CLIP 05]",
        title: "Storytime Cliffhanger",
        category: "podcasters",
        platform: "TIKTOK",
        duration: "0:48",
        accent: "acid",
        pattern: "rings",
        placeholderNote: "Swap videoSrc in site.ts",
      },
      {
        id: "clip-06",
        label: "[PLACEHOLDER CLIP 06]",
        title: "Product Demo Rapid Cut",
        category: "brands",
        platform: "SHORTS",
        duration: "0:27",
        accent: "paper",
        pattern: "stripes",
        placeholderNote: "Swap videoSrc in site.ts",
      },
      {
        id: "clip-07",
        label: "[PLACEHOLDER CLIP 07]",
        title: "Reaction Punch-In",
        category: "creators",
        platform: "TIKTOK",
        duration: "0:22",
        accent: "acid",
        pattern: "split",
        placeholderNote: "Swap videoSrc in site.ts",
      },
    ] satisfies ClipItem[],
  },

  /**
   * ==========================================================================
   * VIEWS CALCULATOR CONFIG — SINGLE EDITABLE RATE
   * Change `ratePer1000Views` below to update the calculator across the site.
   * Currently set to a clearly labelled placeholder rate.
   * ==========================================================================
   */
  calculator: {
    eyebrow: "VIEWS ESTIMATOR",
    headline: "RUN THE MATH.",
    subcopy: "Slide your budget to preview estimated reach at our current placeholder rate.",
    estimateBadge: "ESTIMATE",
    currencySymbol: "$",
    /** Editable cost per 1,000 estimated views (placeholder value). */
    ratePer1000Views: 1.5,
    rateLabel: "PLACEHOLDER RATE",
    minBudget: 500,
    maxBudget: 25000,
    step: 250,
    defaultBudget: 3000,
    presets: [500, 1500, 3000, 7500, 15000, 25000],
    disclaimer:
      "ESTIMATE ONLY — Based on an editable placeholder rate per 1,000 views in src/config/site.ts. Actual reach depends on source content, clip quality, niche, and platform algorithms. Views are not guaranteed.",
    ctaLabel: "Lock a brief",
  },

  joinClipper: {
    eyebrow: "FOR EDITORS & CLIPPERS",
    headline: "CUT CLIPS. GET BRIEFED.",
    subcopy:
      "Know what keeps people watching past second three? Apply to join the CLIPINK clipper roster.",
    badge: "ROSTER OPEN",
    perks: [
      {
        title: "CLEAR BRIEFS",
        desc: "No guessing. Every drop comes with timestamps, style references, and posting rules.",
      },
      {
        title: "SOURCE FOOTAGE READY",
        desc: "Jump straight into editing clean links instead of chasing clients for files.",
      },
      {
        title: "ASYNC WORKFLOW",
        desc: "Work from wherever, pick campaigns that fit your niche, submit links in seconds.",
      },
      {
        title: "FAIR PAYOUT TERMS",
        desc: "Campaign rates are shared up front before you cut a single frame. [Terms placeholder]",
      },
    ],
    form: {
      title: "APPLY AS A CLIPPER",
      demoNotice: "DEMO MODE — Form validates locally. Set forms.clipperApplicationEndpoint in src/config/site.ts to wire live submissions.",
      submitLabel: "Send application",
      successTitle: "APPLICATION LOGGED [DEMO]",
      successBody:
        "No data was sent externally because no endpoint is configured yet. Drop your webhook into src/config/site.ts when you go live.",
      niches: ["Podcasts", "Gaming / Streaming", "Tech & Business", "Sports & Culture", "Brands / UGC"],
      platforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    },
  },

  getClippedModal: {
    badge: "NEW BRIEF",
    title: "GET CLIPPED",
    subcopy: "Drop a link to your channel, show, or launch. We'll map out your clip volume.",
    demoNotice: "DEMO MODE — Set forms.clientInquiryEndpoint in src/config/site.ts to receive briefs.",
    submitLabel: "Send brief",
    successTitle: "BRIEF CAPTURED [DEMO]",
    successBody:
      "No data left your browser. Hook up your email or CRM endpoint in src/config/site.ts to activate live routing.",
  },

  faq: {
    eyebrow: "FAQ",
    headline: "STRAIGHT ANSWERS.",
    items: [
      {
        id: "faq-1",
        question: "What kind of videos work best for clipping?",
        answer:
          "Podcasts, YouTube long-form, livestreams, interviews, keynote talks, and founder Q&As. Anywhere real moments, opinions, or stories already live inside a longer recording.",
      },
      {
        id: "faq-2",
        question: "Are the views in the calculator guaranteed?",
        answer:
          "No. The calculator is strictly an estimate powered by a single editable rate per 1,000 views in our config. Short-form reach depends on hooks, topic demand, and platform algorithms.",
      },
      {
        id: "faq-3",
        question: "Do I keep ownership of my footage and clips?",
        answer:
          "Yes. You own your source content. Exact licensing, clipping permissions, and account usage rules are agreed in writing inside the campaign brief before anything goes live.",
      },
      {
        id: "faq-4",
        question: "How fast can clips start going out?",
        answer:
          "Turnaround depends on footage length and brief complexity. Once source links and brand guidelines are approved, editing and distribution start right away.",
      },
      {
        id: "faq-5",
        question: "How do I replace the placeholder videos and rates?",
        answer:
          "Open src/config/site.ts. Every headline, link, social handle, calculator ratePer1000Views value, form endpoint, and clip videoSrc lives in that single file.",
      },
      {
        id: "faq-6",
        question: "What do I need to apply as a clipper?",
        answer:
          "A link to 1–3 vertical edits you actually cut, the platform you post on most, and the niches you understand best. Style and retention pacing matter more than fancy gear.",
      },
    ] satisfies FaqItem[],
  },

  finalCta: {
    badge: "READY WHEN YOU ARE",
    headline: "STOP LETTING GOOD FOOTAGE DIE.",
    subcopy: "One upload deserves more than one shot at the feed.",
    primaryCta: "Get Clipped",
    secondaryCta: "Become a Clipper",
  },
} as const;

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export function estimateViewsFromBudget(budget: number): number {
  const rate = SITE_CONFIG.calculator.ratePer1000Views;
  if (!rate || rate <= 0) return 0;
  return Math.round((budget / rate) * 1000);
}
