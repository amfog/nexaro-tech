export interface ShowcaseItem {
  code: string;
  name: string;
  subtitle: string;
  type: "product" | "website";
  color: string;
  icon?: string;
  liveUrl?: string;
}

export const showcaseItems: ShowcaseItem[] = [
  // Products (icon-box cards, no liveUrl)
  { code: "NX-001.L", name: "Nexaro Life", subtitle: "Personal AI OS", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/nexaro-life.svg" },
  { code: "NX-002.O", name: "Vicious OS", subtitle: "Esports Operations", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/vicious-os.svg" },
  { code: "NX-003.C", name: "Nexaro CRM", subtitle: "Smart Business CRM", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/nexaro-crm.svg" },
  { code: "NX-004.R", name: "Rent OS", subtitle: "Property & Rent Management", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/rent-os.svg" },
  { code: "NX-005.H", name: "Nexaro HR", subtitle: "HR & Payroll Management", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/nexaro-hr.svg" },
  { code: "NX-002.T", name: "Nexaro Teams OS", subtitle: "Core Operations Platform", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/teams-os.svg", liveUrl: "https://nexaro-teams-os-site.vercel.app/" },
  { code: "NX-006.P", name: "Nexaro IP", subtitle: "IP Management", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/nexaro-logo.svg", liveUrl: "https://nexaroip.vercel.app/en/dashboard" },
  { code: "NX-007.E", name: "Nexaro ERP", subtitle: "Modular Business System", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/nexaro-hr.svg", liveUrl: "https://nexaro-erp.vercel.app/" },
  { code: "NX-000.M", name: "Nexaro Master Control", subtitle: "Master Control Dashboard", type: "product", color: "from-neon-cyan to-neon-purple", icon: "/nexaro-master-control.svg" },

  // Websites (live-preview iframe cards, has liveUrl)
  { code: "WS-001", name: "Abdulrahman Mohamed Portfolio", subtitle: "Personal Developer Portfolio", type: "website", color: "from-neon-cyan to-neon-purple", icon: "/personal-portfolio.svg", liveUrl: "https://project-8qxfy.vercel.app/" },
  { code: "WS-002", name: "Alahsa Festival Platform", subtitle: "Festival Ticketing Platform", type: "website", color: "from-neon-cyan to-neon-purple", icon: "/alahsa-festival.svg", liveUrl: "https://project-i9fer.vercel.app/ar" },
  { code: "WS-003", name: "Pyramids Queue", subtitle: "Event Queue & Registration", type: "website", color: "from-neon-cyan to-neon-purple", icon: "/pyramids-queue.png", liveUrl: "https://pyramidsqueue.com/" },
  { code: "WS-004", name: "Vicious Esports Website", subtitle: "Esports Organization Website", type: "website", color: "from-neon-cyan to-neon-purple", icon: "/vicious-website.png", liveUrl: "https://vicioussa.vercel.app/en" },
  { code: "WS-005", name: "Phygital KSA", subtitle: "National Phygital Competitions", type: "website", color: "from-neon-cyan to-neon-purple", icon: "/phygital-ksa-logo.png", liveUrl: "https://phygital-ksa.vercel.app" },
  { code: "WS-006", name: "Ahmed Kamal IP Law", subtitle: "Trademark & IP Legal Practice", type: "website", color: "from-neon-cyan to-neon-purple", liveUrl: "https://ahmedkamal-uat.vercel.app/ar" },
];
