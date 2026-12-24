import type { ComplaintCategory, DifficultyLevel, LearningTopic } from '@/types';

export const CATEGORY_LABELS: Record<ComplaintCategory, string> = {
  plumbing: 'Plumbing',
  electrical: 'Electrical',
  maintenance: 'Maintenance',
  security: 'Security',
  cleanliness: 'Cleanliness',
  noise: 'Noise',
  parking: 'Parking',
  other: 'Other',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const LEARNING_TOPICS: readonly LearningTopic[] = [
  {
    id: 'topic-plumbing-leak',
    title: 'Reporting a Dripping Faucet or Slow Drain',
    summary:
      'Learn the exact details plumbers need to diagnose minor sink leaks and slow drainage on the first visit.',
    category: 'plumbing',
    difficulty: 'beginner',
    readingTimeMinutes: 4,
    sampleOpening:
      'Kitchen sink in Block B, Unit 204 drains slowly and drips under the P-trap after running hot water.',
    keyTakeaways: [
      'Specify which fixture is affected (kitchen sink, guest bath, utility tap).',
      'Mention whether water is actively pooling or only dripping during use.',
      'Note if the shut-off valve is accessible and currently dry.',
    ],
    checklist: [
      'Confirm the unit number and exact room.',
      'Place a small container underneath if actively dripping.',
      'Note when you first observed the leak.',
      'Keep under-sink items clear before inspection.',
    ],
  },
  {
    id: 'topic-ceiling-seepage',
    title: 'Escalating Ceiling Seepage Between Floors',
    summary:
      'Document moisture spreading from an upper unit calmly so both residents and facility engineers can coordinate safely.',
    category: 'plumbing',
    difficulty: 'advanced',
    readingTimeMinutes: 7,
    sampleOpening:
      'A damp patch (~25 cm) appeared on the master bathroom ceiling of Unit 302 directly beneath Unit 402’s shower area.',
    keyTakeaways: [
      'Measure or describe approximate patch size and whether paint is bubbling.',
      'Avoid blaming upstairs neighbors—ask for a joint inspection instead.',
      'Flag immediately if water is near light fixtures or ceiling fans.',
    ],
    checklist: [
      'Take a well-lit dated photo from a safe distance.',
      'Note whether the patch grows after peak shower hours.',
      'Switch off nearby affected light circuits if dampness spreads.',
      'Ask the association manager to notify both units.',
    ],
  },
  {
    id: 'topic-corridor-lighting',
    title: 'Dark Corridor & Stairwell Lighting',
    summary:
      'Flag burnt-out bulbs or faulty motion sensors in shared walkways before they become a trip hazard.',
    category: 'electrical',
    difficulty: 'beginner',
    readingTimeMinutes: 3,
    sampleOpening:
      'Two ceiling lights on the 3rd floor east corridor (outside Units 305–307) have been out since Tuesday evening.',
    keyTakeaways: [
      'Identify the floor, wing, and nearest apartment numbers or stairwell.',
      'State if the fixture flickers, stays off completely, or triggers late.',
      'Highlight evening safety risks for elderly residents or children.',
    ],
    checklist: [
      'Check if neighboring corridor lights work normally.',
      'Avoid touching exposed fixtures or switches.',
      'Mention the exact time of day visibility drops.',
    ],
  },
  {
    id: 'topic-breaker-tripping',
    title: 'Repeated Power Tripping & Panel Faults',
    summary:
      'Describe recurring circuit trips clearly so electricians can separate appliance overload from common-panel issues.',
    category: 'electrical',
    difficulty: 'intermediate',
    readingTimeMinutes: 6,
    sampleOpening:
      'The shared AC sub-panel for Block A, Floor 2 tripped twice today around 2:00 PM during normal load.',
    keyTakeaways: [
      'Record the approximate time and which appliances or zones were active.',
      'Never repeatedly force a breaker that trips immediately.',
      'Note any burning smell or warmth as an urgent safety alert.',
    ],
    checklist: [
      'Log at least two timestamps if the issue repeats.',
      'Check whether nearby units experienced the same outage.',
      'Report immediately via emergency desk if sparks or odor occur.',
    ],
  },
  {
    id: 'topic-elevator-delay',
    title: 'Elevator Door & Service Delay Reports',
    summary:
      'Share precise lift IDs, floor numbers, and symptoms so maintenance vendors can replicate intermittent faults.',
    category: 'maintenance',
    difficulty: 'intermediate',
    readingTimeMinutes: 5,
    sampleOpening:
      'Tower C Passenger Lift #2 pauses for 10 seconds before closing on Floor 5 and emits a high beep.',
    keyTakeaways: [
      'Include the tower name and lift number posted inside the cabin.',
      'Distinguish between cosmetic wear and leveling/door-sensor faults.',
      'Remind residents to use stairs if anyone notices jerky stopping.',
    ],
    checklist: [
      'Note the exact lift label (e.g., Passenger Lift #1 or Service Lift).',
      'Record which floor(s) triggered the issue.',
      'Check if the emergency intercom works only if safe to observe.',
    ],
  },
  {
    id: 'topic-handrail-safety',
    title: 'Broken Handrails & Lobby Safety Hazards',
    summary:
      'Report loose railings, cracked tiles, or wet lobby zones concisely so staff can place warning cones quickly.',
    category: 'maintenance',
    difficulty: 'beginner',
    readingTimeMinutes: 4,
    sampleOpening:
      'The lower handrail bracket on the main lobby ramp near Gate 1 feels loose when weight is applied.',
    keyTakeaways: [
      'Highlight immediate slip, trip, or fall risk at the top of your message.',
      'Give a clear landmark such as entry ramp, mailbox wall, or fire door.',
      'Suggest temporary signage if the hazard sits in a busy walkway.',
    ],
    checklist: [
      'Describe the exact location using permanent landmarks.',
      'State whether the area is still safe to walk through.',
      'Confirm the repair deadline with the facility desk.',
    ],
  },
  {
    id: 'topic-gate-intercom',
    title: 'Malfunctioning Gate Reader or Intercom',
    summary:
      'Report offline RFID readers, dead intercom chimes, or misaligned magnetic locks without compromising access logs.',
    category: 'security',
    difficulty: 'intermediate',
    readingTimeMinutes: 5,
    sampleOpening:
      'Basement pedestrian door reader near Pillar B4 flashes red for valid resident tags as of 7:45 AM.',
    keyTakeaways: [
      'State whether all residents are affected or only a single card/unit.',
      'Avoid posting sensitive PIN codes or private phone numbers publicly.',
      'Request a temporary guard verification procedure while awaiting repair.',
    ],
    checklist: [
      'Verify with a neighbor whether it is a tag or reader issue.',
      'Note the pillar, gate, or door label.',
      'Do not prop fire-rated security doors open unattended.',
    ],
  },
  {
    id: 'topic-waste-pickup',
    title: 'Documenting Missed Garbage Pickups',
    summary:
      'Keep hygiene complaints constructive by noting collection windows, bin locations, and overflow impact.',
    category: 'cleanliness',
    difficulty: 'beginner',
    readingTimeMinutes: 3,
    sampleOpening:
      'Dry-waste bins at Block D’s rear collection point were not emptied during the 8:00 AM morning pickup.',
    keyTakeaways: [
      'Separate wet, dry, and recycling bins so housekeeping assigns the right team.',
      'Specify whether bins are overflowing or attracting pests.',
      'Keep wording respectful toward groundkeeping staff.',
    ],
    checklist: [
      'Confirm the scheduled collection time has already passed.',
      'Identify the waste station or floor chute clearly.',
      'Note if lid damage or odor requires urgent cleaning.',
    ],
  },
  {
    id: 'topic-reserved-parking',
    title: 'Unauthorized Parking in Reserved Bays',
    summary:
      'Submit clear, verifiable parking reports with slot numbers, timings, and vehicle cues while keeping privacy respectful.',
    category: 'parking',
    difficulty: 'beginner',
    readingTimeMinutes: 4,
    sampleOpening:
      'A silver hatchback without a resident sticker has occupied reserved bay A-12 since 6:30 PM.',
    keyTakeaways: [
      'Include the bay number, basement level, and observation start time.',
      'Provide neutral descriptors—type, color, and sticker status.',
      'Contact security first before confronting vehicle owners directly.',
    ],
    checklist: [
      'Double-check your assigned bay number and level.',
      'Notify the security desk for a polite announcement.',
      'Request an update if the bay remains blocked after 30 minutes.',
    ],
  },
  {
    id: 'topic-quiet-hours',
    title: 'Writing Calm Quiet-Hours Complaints',
    summary:
      'Address late-night renovation or event noise factually using association bylaws instead of emotional language.',
    category: 'noise',
    difficulty: 'intermediate',
    readingTimeMinutes: 5,
    sampleOpening:
      'Intermittent power drilling from the 4th floor west wing continued between 9:40 PM and 10:15 PM, past quiet hours.',
    keyTakeaways: [
      'Stick to observable facts: sound type, start/end times, and affected units.',
      'Reference community quiet-hour rules neutrally.',
      'Route repeat issues to the association office rather than late-night arguments.',
    ],
    checklist: [
      'Record start time and duration of the disturbance.',
      'Confirm the community quiet-hours policy window.',
      'Use neutral, polite phrasing focused on sleep and comfort.',
    ],
  },
  {
    id: 'topic-move-in-approval',
    title: 'Requesting Move-In or Renovation Approvals',
    summary:
      'Prevent unexpected fines or elevator conflicts by submitting complete advance notices before deliveries or work.',
    category: 'other',
    difficulty: 'beginner',
    readingTimeMinutes: 4,
    sampleOpening:
      'Requesting service-lift booking and move-in pass for Unit 108 on Saturday, 9:00 AM–1:00 PM.',
    keyTakeaways: [
      'Apply at least 48–72 hours ahead of scheduled moving trucks.',
      'Include vendor contact name, vehicle type, and expected hours.',
      'Clarify deposit rules and protective floor-covering requirements.',
    ],
    checklist: [
      'Confirm permitted moving/renovation days and hours.',
      'Book the service elevator in advance.',
      'Share gate pass details with your mover before arrival.',
    ],
  },
  {
    id: 'topic-multi-unit-escalation',
    title: 'Preparing Multi-Unit Escalation Summaries',
    summary:
      'Consolidate recurring issues affecting several flats into a single crisp summary ready for committee review.',
    category: 'other',
    difficulty: 'advanced',
    readingTimeMinutes: 8,
    sampleOpening:
      'Four units along Stack 3 (203, 303, 403, 503) reported recurring low water pressure between 7:00 AM and 8:30 AM this week.',
    keyTakeaways: [
      'Group duplicate tickets by root cause so teams see the full pattern.',
      'List affected unit numbers, dates, and prior ticket references chronologically.',
      'End with one clear requested outcome (inspection, vendor quote, or timeline).',
    ],
    checklist: [
      'Collect prior complaint IDs and response dates.',
      'Confirm permission before naming other residents.',
      'Include a realistic requested update date for the committee.',
    ],
  },
] as const;
