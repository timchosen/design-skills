/** The ten SaaS landing-page styles in the design lab (/lab). */
export interface LabStyle {
  slug: string;
  n: string;
  name: string;
  summary: string;
  like: string;
  fonts: string;
  /** Google Fonts css2 query (family=...&family=...). */
  googleFonts: string;
}

export const LAB_STYLES: LabStyle[] = [
  {
    slug: "calm",
    n: "01",
    name: "Calm commerce",
    summary: "Light and quiet: centred hero, product in a soft frame, floating order cards.",
    like: "WordPress.com, Tapp",
    fonts: "Nunito Sans + Inter",
    googleFonts: "family=Nunito+Sans:opsz,wght@6..12,400..700&family=Inter:wght@400;500;600;700",
  },
  {
    slug: "dark",
    n: "02",
    name: "Dark precision",
    summary: "Night mode, hairline grid, the product tilted back in 3D.",
    like: "Linear, Raycast",
    fonts: "Inter Tight + Inter",
    googleFonts: "family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600",
  },
  {
    slug: "gradient",
    n: "03",
    name: "Gradient wave",
    summary: "A moving diagonal gradient, layered screens, slanted bands and code.",
    like: "Stripe",
    fonts: "Sora + Inter",
    googleFonts: "family=Sora:wght@400;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400",
  },
  {
    slug: "editorial",
    n: "04",
    name: "Friendly editorial",
    summary: "Serif headlines, hand-drawn doodles, tabs and a quote wall.",
    like: "Notion, Basecamp",
    fonts: "Newsreader + Inter",
    googleFonts: "family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Inter:wght@400;500;600",
  },
  {
    slug: "bold",
    n: "05",
    name: "Bold blocks",
    summary: "Loud colour, thick outlines, hard shadows and stickers.",
    like: "Gumroad, Mailchimp",
    fonts: "Archivo (condensed) + Archivo",
    googleFonts: "family=Archivo:wdth,wght@62..125,400..900",
  },
  {
    slug: "developer",
    n: "06",
    name: "Developer split",
    summary: "Code first: ⌘K search, a terminal that types, framework tabs.",
    like: "Vercel, Supabase",
    fonts: "Geist + Geist Mono",
    googleFonts: "family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500",
  },
  {
    slug: "glass",
    n: "07",
    name: "Soft glass",
    summary: "Frosted panels over drifting colour, a floating pill menu, bento cards.",
    like: "Framer-style AI tools",
    fonts: "Manrope",
    googleFonts: "family=Manrope:wght@400;500;700;800",
  },
  {
    slug: "enterprise",
    n: "08",
    name: "Enterprise trust",
    summary: "Mega menu, email sign-up, numbers and proof up front.",
    like: "HubSpot, Intercom",
    fonts: "IBM Plex Sans",
    googleFonts: "family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400",
  },
  {
    slug: "story",
    n: "09",
    name: "Scroll story",
    summary: "Cinematic: huge type, one idea per screen, the product pinned while you scroll.",
    like: "Apple product pages",
    fonts: "Outfit + Inter",
    googleFonts: "family=Outfit:wght@500;600;700;800&family=Inter:wght@400;500",
  },
  {
    slug: "illustrated",
    n: "10",
    name: "Illustrated",
    summary: "Warm and approachable: drawn shop scenes, faces and bouncy motion.",
    like: "Slack, Loom",
    fonts: "Lexend",
    googleFonts: "family=Lexend:wght@400;500;600;700",
  },
];
