import {
  BookmarkCheck,
  Car,
  ClipboardCheck,
  Droplets,
  Gauge,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { ComplaintCategory } from '@/types';

export interface BenefitItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ComplaintTopicItem {
  category: ComplaintCategory;
  title: string;
  summary: string;
  exampleHint: string;
  icon: LucideIcon;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Choose a complaint topic',
    description:
      'Pick the area that matches your situation—from bathroom leaks to gate access or corridor lighting.',
  },
  {
    step: '02',
    title: 'Review a clear example',
    description:
      'See what details matter most: exact unit or floor, urgency level, safety impact, and calm wording.',
  },
  {
    step: '03',
    title: 'Save it for quick reuse',
    description:
      'Group helpful references into collections so residents and committee members always have a starting point.',
  },
] as const;

export const ILLUSTRATIVE_STATS: readonly StatItem[] = [
  {
    value: '40+',
    label: 'Example scenarios',
    detail: 'Realistic apartment issues covered',
  },
  {
    value: '8',
    label: 'Complaint categories',
    detail: 'Plumbing, electrical, security & more',
  },
  {
    value: '24–48 hrs',
    label: 'Standard response goal',
    detail: 'Typical window for routine fixes',
  },
  {
    value: '3 steps',
    label: 'Guided reporting flow',
    detail: 'Topic, details, and clear follow-up',
  },
] as const;

export const KEY_BENEFITS: readonly BenefitItem[] = [
  {
    title: 'Clear, structured descriptions',
    description:
      'Learn how to include unit number, location, timing, and observable impact so maintenance staff know exactly what to check.',
    icon: ClipboardCheck,
  },
  {
    title: 'Honest priority guidance',
    description:
      'Separate urgent safety risks—like active water leaks or exposed wiring—from routine cosmetic touch-ups.',
    icon: Gauge,
  },
  {
    title: 'Reusable saved collections',
    description:
      'Bookmark common apartment complaint examples into organized lists for quick access during future association updates.',
    icon: BookmarkCheck,
  },
  {
    title: 'Beginner-friendly language',
    description:
      'Designed for first-time tenants, homeowners, and volunteer committee members with zero confusing jargon.',
    icon: Users,
  },
] as const;

export const FEATURED_TOPICS: readonly ComplaintTopicItem[] = [
  {
    category: 'plumbing',
    title: 'Plumbing & Water Leaks',
    summary: 'Slow drains, dripping taps, low water pressure, or ceiling seepage.',
    exampleHint: 'e.g., Under-sink leak in Block B, Unit 204',
    icon: Droplets,
  },
  {
    category: 'electrical',
    title: 'Electrical & Lighting',
    summary: 'Flickering stairwell lights, tripped breakers, or faulty sockets.',
    exampleHint: 'e.g., 3rd floor corridor light not turning on',
    icon: Zap,
  },
  {
    category: 'maintenance',
    title: 'Common Area Maintenance',
    summary: 'Lift service delays, loose handrails, broken doors, or repainting.',
    exampleHint: 'e.g., Service lift door closing slowly',
    icon: Wrench,
  },
  {
    category: 'security',
    title: 'Security & Gate Access',
    summary: 'Intercom issues, visitor entry logs, CCTV coverage, or latch repairs.',
    exampleHint: 'e.g., Basement entry card reader offline',
    icon: ShieldCheck,
  },
  {
    category: 'cleanliness',
    title: 'Cleanliness & Waste',
    summary: 'Missed garbage pickups, overflowing bins, or lobby housekeeping.',
    exampleHint: 'e.g., Recycling bin overflow near Gate 2',
    icon: Sparkles,
  },
  {
    category: 'parking',
    title: 'Parking & Visitor Bays',
    summary: 'Blocked slots, faded bay markings, or unauthorized vehicle parking.',
    exampleHint: 'e.g., Visitor vehicle parked in slot A-12',
    icon: Car,
  },
  {
    category: 'noise',
    title: 'Noise & Quiet Hours',
    summary: 'Late-night renovation noise, loud events, or generator vibration.',
    exampleHint: 'e.g., Drilling reported after 9:00 PM',
    icon: Volume2,
  },
  {
    category: 'other',
    title: 'Other Association Requests',
    summary: 'Move-in permissions, amenity bookings, signage, or general queries.',
    exampleHint: 'e.g., Requesting updated notice board info',
    icon: MessageSquare,
  },
] as const;

export const HERO_SAMPLE_COMPLAINT = {
  id: 'FX-EXAMPLE-104',
  title: 'Slow drainage under kitchen sink with minor cabinet dampness',
  location: 'Block B · Unit 204',
  category: 'Plumbing',
  priority: 'Medium Priority',
  status: 'In Progress',
  summary:
    'Observed steady pooling after washing dishes since yesterday evening. Shut-off valve is currently dry and accessible.',
  timeline: [
    { label: 'Reported with clear unit & photo note', done: true },
    { label: 'Assigned to building plumber', done: true },
    { label: 'Inspection scheduled (tomorrow, 10:30 AM)', done: false },
  ],
} as const;
