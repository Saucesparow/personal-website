import type { CaseStudy, Job, ServiceCard, Testimonial } from '../types';

export const PORTFOLIO_URL =
  'https://drive.google.com/drive/folders/1h8Z6_MNBSo390TjfG3YuLtu3iBedoGRt?usp=sharing';
export const RESUME_URL =
  'https://drive.google.com/file/d/1__t8-eevNs00Fb4aB_BWmjgEr2P67Qru/view?usp=sharing';
export const CALENDLY_URL = 'https://calendly.com/desolocthelbert3/30min';
export const EMAIL = 'desolocthelbert3@gmail.com';
export const PHONE = '+63 961 083 2490';
export const PHONE_HREF = 'tel:+639610832490';

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Clients shown in the ticker that have no card in the experience section. */
export const EXTRA_CLIENTS: string[] = [];

export const HERO_ROLES = [
  'GoHighLevel Specialist',
  'n8n Automation Expert',
  'Claude AI Developer',
  'Funnel & Website Designer',
];

export const PROCESS_STEPS = [
  { title: 'Audit', text: 'I analyze your current workflow and operations.' },
  { title: 'Find the leaks', text: 'Identify bottlenecks and manual tasks slowing you down.' },
  { title: 'Automate', text: 'Build automated systems in GoHighLevel & n8n to replace manual work.' },
  { title: 'Connect', text: 'Integrate your disconnected tools into one unified ecosystem.' },
  { title: 'Scale', text: 'Ensure everything is scalable, branded, and simple for your team.' },
];

export const SERVICES: ServiceCard[] = [
  {
    title: 'GoHighLevel System Architecture',
    problem: 'Messy pipelines, dropped leads, and manual follow-ups.',
    outcome:
      'A centralized, automated CRM that runs your operations seamlessly, with pipelines, campaigns, and automations all connected.',
  },
  {
    title: 'Funnel & Website Development',
    problem: 'Low conversion rates, slow pages, and disconnected systems.',
    outcome:
      'High-converting funnels and websites that capture and route leads directly into automated workflows.',
  },
  {
    title: 'AI & n8n Automation',
    problem: 'Data silos and manual data entry across disconnected tools.',
    outcome:
      'Custom n8n and Claude AI workflows where data flows instantly and accurately, including smart chatbots, content generation, and intelligent automation.',
  },
  {
    title: 'Facebook Management & Design',
    problem: 'Inconsistent branding and content that fails to generate leads.',
    outcome:
      'Strategic Facebook management, ad campaigns, and graphic design that grow your audience and bring in quality leads.',
  },
];

export const SKILLS = [
  'GoHighLevel CRM Setup & Management',
  'Sales Funnels & Landing Pages',
  'Workflow Automation & Triggers',
  'Lead Routing & Pipeline Management',
  'Client Onboarding Systems',
  'Facebook Page & Ads Management',
  'Integrations (n8n, Make, Zapier, Webhooks)',
  'Claude AI Integration',
  'Graphic Design & Branding',
  'HTML / CSS / JavaScript',
];

/** Tool chips, each with its logo from public/images/tools. */
export const TOOLS: { name: string; logo: string }[] = [
  { name: 'GoHighLevel (GHL)', logo: '/images/tools/ghl.png' },
  { name: 'n8n', logo: '/images/tools/n8n.svg' },
  { name: 'Claude AI', logo: '/images/tools/claude.svg' },
  { name: 'Make.com', logo: '/images/tools/make.svg' },
  { name: 'Zapier', logo: '/images/tools/zapier.svg' },
  { name: 'Meta Ads Manager', logo: '/images/tools/meta.svg' },
  { name: 'Supabase', logo: '/images/tools/supabase.svg' },
  { name: 'Canva', logo: '/images/tools/canva.jpg' },
  { name: 'Photoshop', logo: '/images/tools/photoshop.png' },
  { name: 'CapCut Pro', logo: '/images/tools/capcut.png' },
];

export const JOBS: Job[] = [
  {
    icon: '📣',
    company: 'Pillar Digital Marketing', logo: '/images/pillar-logo.png',
    role: 'GoHighLevel / AI Specialist / Marketing',
    points: ['Build Website', 'Build Funnel', 'Automation', 'FB Ads Campaign'],
  },
  {
    icon: '⚙️',
    logo: '/images/images (1).png',
    company: 'Trioforce Digital Marketing',
    role: 'GHL Specialist',
    points: ['Creating funnels / Website', 'Automation / Integration'],
  },
  {
    icon: '🧠',
    logo: '/images/brain-hub-logo.png',
    company: 'Brain Hub',
    role: 'Digital Marketing / GHL Specialist',
    points: [
      'Creating Digital Product',
      'Creating funnels / Website',
      'Automation / Integration',
      'AI image / AI Videos',
    ],
  },
  {
    icon: '📊',
    company: 'Garage Door Repair',
    role: 'Bookkeeping & Executive Assistant',
    points: [
      'Managed accounts payable and receivable.',
      'Reconciled bank and credit card statements.',
      'Prepared financial reports.',
      'Assisted in budget preparation.',
      'Conducted audits for compliance.',
    ],
  },
  {
    icon: '🏡',
    logo: '/images/paramount_home_group_logo (1).jpg',
    company: 'Paramount Home Group',
    role: 'Personal Assistant',
    points: [
      'Managed MLS listings, ensuring accurate and timely updates.',
      'Coordinated showings, inspections, and closings.',
      'Maintained CRM database and tracked leads to support the agent pipeline.',
    ],
  },
  {
    icon: '💪',
    logo: '/images/fbc-logo.jpg',
    company: 'Fitness Business Consulting',
    role: 'GoHighLevel Tech-Support',
    points: ['Automation Support', 'Meta Ads', 'Client Onboarding'],
  },
  {
    icon: '🤖',
    company: 'Baccarat Automates', logo: '/images/baccarat-logo.png',
    role: 'GoHighLevel / AI Specialist',
    points: ['Build Website', 'GHL Automation', 'Claude coding'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    tag: 'Dashboard',
    name: 'Client Status Dashboard',
    image: '/images/work/client-dashboard.jpg',
    chips: ['Google Sheets', 'n8n', 'Supabase'],
    desc: 'Built a live sales dashboard (Google Sheet → n8n → Supabase → HTML) that tracks client status and generates clean status reports automatically.',
  },
  {
    tag: 'Funnel',
    name: 'Website, Landing Page & Funnel',
    image: '/images/work/funnel-summit.jpg',
    chips: ['Funnels', 'Landing pages', 'CRO'],
    desc: 'Designed and built a high-converting landing page and registration funnel that filled a full cohort in under 48 hours.',
  },
  {
    tag: 'AI Automation',
    name: 'n8n + Claude AI Workflows',
    image: '/images/work/n8n-workflow.jpg',
    chips: ['n8n', 'Claude AI', 'Webhooks'],
    desc: 'Connected disconnected tools with custom n8n workflows and Claude AI to automate content generation and intelligent follow-ups.',
  },
  {
    tag: 'Pipeline',
    name: 'Automated Thumbnail Pipeline',
    image: '/images/work/thumbnail-pipeline.jpg',
    chips: ['Automation', 'Design', 'AI images'],
    desc: 'Engineered an automated graphic and thumbnail generation pipeline that produces on-brand creative at scale.',
  },
  {
    tag: 'CRM',
    name: 'GoHighLevel CRM Builds',
    image: '/images/work/ghl-crm.jpg',
    chips: ['GoHighLevel', 'Pipelines', 'Campaigns'],
    desc: 'Full CRM and funnel builds inside GoHighLevel, with pipelines, automations, and campaigns all connected end to end.',
  },
  {
    tag: 'Marketing',
    name: 'Facebook Ads & Management',
    image: '/images/work/facebook-ads.jpg',
    chips: ['Meta Ads', 'Content', 'Lead gen'],
    desc: 'Managed Facebook pages, ad campaigns, and content creation that grew audiences and generated quality leads.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Thelbert completely transformed our online presence. The registration page he built converted so well, we filled our entire cohort in under 48 hours.',
    name: 'Sarah Mitchell',
    title: 'Program Director',
    initials: 'SM',
    grad: 'from-blue-300 to-blue-600',
  },
  {
    quote:
      'Working with Thelbert was seamless. He understood our brand immediately and delivered a site that looks premium, loads fast, and actually gets us leads.',
    name: 'James Carter',
    title: 'Founder',
    initials: 'JC',
    grad: 'from-blue-500 to-blue-700',
  },
  {
    quote:
      "I've worked with a lot of designers, and Thelbert is in a different league. The attention to detail, the speed, and the final product are all exceptional.",
    name: 'Melissa Torres',
    title: 'Marketing Lead',
    initials: 'MT',
    grad: 'from-blue-400 to-blue-600',
  },
  {
    quote:
      'Our funnels and landing pages started converting almost immediately. You can tell everything was built with strategy.',
    name: 'Kevin Santos',
    title: 'Agency Owner',
    initials: 'KS',
    grad: 'from-blue-600 to-blue-400',
  },
  {
    quote:
      'We were already using GoHighLevel but everything was messy. After the optimization, our pipeline became clear and we stopped losing leads. Huge difference.',
    name: 'Daniel Reyes',
    title: 'Operations Manager',
    initials: 'DR',
    grad: 'from-blue-300 to-blue-700',
  },
  {
    quote:
      'The designs made our brand look 10x more professional. Our ads finally started getting attention and engagement.',
    name: 'Adrian Lopez',
    title: 'Business Owner',
    initials: 'AL',
    grad: 'from-blue-500 to-blue-600',
  },
];
