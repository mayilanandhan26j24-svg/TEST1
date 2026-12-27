import type { BadgeTone } from '@/components/ui/Badge';
import type { TrackedComplaint, TrackingStatus } from '@/types';

export const TRACKING_STATUS_ORDER: readonly TrackingStatus[] = [
  'draft',
  'submitted',
  'acknowledged',
  'in_progress',
  'resolved',
  'closed',
] as const;

export interface TrackingStatusMeta {
  label: string;
  tone: BadgeTone;
  progress: number;
  defaultNextAction: string;
}

export const TRACKING_STATUS_META: Record<TrackingStatus, TrackingStatusMeta> = {
  draft: {
    label: 'Draft',
    tone: 'neutral',
    progress: 12,
    defaultNextAction:
      'Review unit details, attach a clear photo if available, and submit the complaint.',
  },
  submitted: {
    label: 'Submitted',
    tone: 'info',
    progress: 28,
    defaultNextAction:
      'Keep your reference ID handy. Expect an acknowledgment within the standard response window.',
  },
  acknowledged: {
    label: 'Acknowledged',
    tone: 'brand',
    progress: 48,
    defaultNextAction:
      'Wait for technician assignment or respond if staff request access timing.',
  },
  in_progress: {
    label: 'In Progress',
    tone: 'warning',
    progress: 70,
    defaultNextAction:
      'Provide access during the scheduled visit window and note any changes in severity.',
  },
  resolved: {
    label: 'Resolved',
    tone: 'success',
    progress: 90,
    defaultNextAction:
      'Inspect the repair (e.g., verify dryness or lighting after 24 hours) and confirm closure.',
  },
  closed: {
    label: 'Closed',
    tone: 'neutral',
    progress: 100,
    defaultNextAction:
      'No further action needed. Reference this ticket ID if the issue ever recurs.',
  },
};

export const SAMPLE_TRACKED_COMPLAINTS: readonly TrackedComplaint[] = [
  {
    id: 'FX-2026-1018',
    title: 'Balcony drain leaf guard loose after windy evening',
    category: 'maintenance',
    urgency: 'low',
    location: 'Block C · Unit 504 Balcony',
    status: 'draft',
    createdAt: '2026-12-27T14:20:00Z',
    updatedAt: '2026-12-27T14:35:00Z',
    comments: [
      {
        id: 'c-1018-1',
        author: 'System',
        role: 'system',
        body: 'Saved as a local draft. Not yet routed to the maintenance helpdesk.',
        createdAt: '2026-12-27T14:20:00Z',
      },
    ],
    nextAction:
      'Add a daytime photo of the balcony drain cover and submit the draft when ready.',
  },
  {
    id: 'FX-2026-1024',
    title: 'Missed evening dry-waste pickup at rear bin station',
    category: 'cleanliness',
    urgency: 'medium',
    location: 'Block D · Rear Collection Station',
    status: 'submitted',
    createdAt: '2026-12-27T11:10:00Z',
    updatedAt: '2026-12-27T11:10:00Z',
    comments: [
      {
        id: 'c-1024-1',
        author: 'Resident',
        role: 'resident',
        body: 'Blue dry-waste bins were not emptied during the morning round; cartons are neatly tied beside the bin.',
        createdAt: '2026-12-27T11:10:00Z',
      },
    ],
    nextAction:
      'Allow 4–12 hours for housekeeping acknowledgment before sending a polite follow-up.',
  },
  {
    id: 'FX-2026-1031',
    title: 'Basement pedestrian RFID reader flashing red on valid tags',
    category: 'security',
    urgency: 'high',
    location: 'Basement 1 · Pillar B4 Door',
    status: 'acknowledged',
    createdAt: '2026-12-26T07:55:00Z',
    updatedAt: '2026-12-26T08:40:00Z',
    assignedTo: 'Security Supervisor · R. Nair',
    comments: [
      {
        id: 'c-1031-1',
        author: 'Resident',
        role: 'resident',
        body: 'Confirmed failure with two separate resident tags at 7:45 AM.',
        createdAt: '2026-12-26T07:55:00Z',
      },
      {
        id: 'c-1031-2',
        author: 'R. Nair',
        role: 'staff',
        body: 'Acknowledged. Guard team alerted and access-control vendor notified for same-day visit.',
        createdAt: '2026-12-26T08:40:00Z',
      },
    ],
    nextAction:
      'Use the staffed lobby ramp temporarily and watch for vendor ETA update.',
  },
  {
    id: 'FX-2026-1042',
    title: 'Master bathroom ceiling damp patch below Unit 402 shower',
    category: 'plumbing',
    urgency: 'high',
    location: 'Block B · Unit 302 (below 402)',
    status: 'in_progress',
    createdAt: '2026-12-25T09:00:00Z',
    updatedAt: '2026-12-26T15:15:00Z',
    assignedTo: 'Facility Plumbing Team',
    comments: [
      {
        id: 'c-1042-1',
        author: 'Resident',
        role: 'resident',
        body: 'Attached dated wide and close-up photos. Light circuit remains dry.',
        createdAt: '2026-12-25T09:00:00Z',
      },
      {
        id: 'c-1042-2',
        author: 'Facility Manager',
        role: 'staff',
        body: 'Joint inspection completed with Unit 402. Cracked floor-trap grout identified; epoxy sealing underway.',
        createdAt: '2026-12-26T15:15:00Z',
      },
    ],
    nextAction:
      'Avoid touching wet plaster and take a comparison photo 48 hours after sealing.',
  },
  {
    id: 'FX-2026-1055',
    title: 'Stairwell B ceiling LED panels out on 3rd floor east wing',
    category: 'electrical',
    urgency: 'high',
    location: 'Tower A · 3rd Floor East Wing',
    status: 'resolved',
    createdAt: '2026-12-23T19:05:00Z',
    updatedAt: '2026-12-24T11:30:00Z',
    assignedTo: 'Duty Electrician · M. Kumar',
    comments: [
      {
        id: 'c-1055-1',
        author: 'M. Kumar',
        role: 'staff',
        body: 'Replaced both failed LED ceiling drivers outside Units 305–307 and verified circuit voltage.',
        createdAt: '2026-12-24T11:30:00Z',
      },
    ],
    nextAction:
      'Confirm the lights trigger automatically after dusk today, then mark the ticket closed.',
  },
  {
    id: 'FX-2026-1060',
    title: 'Passenger Lift #2 door sensor pausing on Floor 5',
    category: 'maintenance',
    urgency: 'medium',
    location: 'Tower C · Passenger Lift #2',
    status: 'closed',
    createdAt: '2026-12-19T08:50:00Z',
    updatedAt: '2026-12-22T09:10:00Z',
    assignedTo: 'Elevator AMC Vendor',
    comments: [
      {
        id: 'c-1060-1',
        author: 'AMC Technician',
        role: 'staff',
        body: 'Cleaned Floor 5 optical door curtain strip and re-aligned rollers across 10 test trips.',
        createdAt: '2026-12-20T14:00:00Z',
      },
      {
        id: 'c-1060-2',
        author: 'Resident',
        role: 'resident',
        body: 'Peak morning trips ran smoothly for two straight days. Happy to close—thank you!',
        createdAt: '2026-12-22T09:10:00Z',
      },
    ],
    nextAction:
      'No action needed. Quote FX-2026-1060 if the door sensor pauses again.',
  },
];
