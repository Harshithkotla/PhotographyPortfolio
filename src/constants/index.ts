// ── Constants ─────────────────────────────────────────────────────────────────

import type { NavItem, SocialLink } from '@/types';
import { Instagram, Github, Linkedin, Mail } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'nav-home' },
  { label: 'Gallery', href: '#gallery', id: 'nav-gallery' },
  { label: 'Videos', href: '#videos', id: 'nav-videos' },
  { label: 'About', href: '#about', id: 'nav-about' },
  { label: 'Contact', href: '#contact', id: 'nav-contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Email',
    url: 'mailto:kotlaharshith0407@gmail.com',
    label: 'Send an email',
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/kotla_harshith_',
    label: 'Follow on Instagram',
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/Harshithkotla',
    label: 'View on GitHub',
  },
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/harshith-kotla/',
    label: 'Connect on LinkedIn',
  },
];

export const SOCIAL_ICONS = {
  Email: Mail,
  Instagram: Instagram,
  GitHub: Github,
  LinkedIn: Linkedin,
};

// Animation variants shared across components
export const FADE_UP = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const FADE_IN = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const STAGGER_CHILDREN = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
