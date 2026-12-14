/* Shared types for the site's content. */

/* ── Content ── */

export interface ServiceCard {
  title: string;
  problem: string;
  outcome: string;
}

export interface Job {
  icon: string;
  logo?: string;
  company: string;
  role: string;
  points: string[];
}

export interface CaseStudy {
  tag: string;
  name: string;
  desc: string;
  chips: string[];
  /** Screenshot shown on the card, 2:1. Falls back to the tag word. */
  image?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  initials: string;
  grad: string;
}
