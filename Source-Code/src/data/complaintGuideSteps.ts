export interface GuideContactRow {
  issueType: string;
  firstContact: string;
  typicalWindow: string;
}

export interface GuideWordingPair {
  goodLabel: string;
  goodText: string;
  avoidLabel: string;
  avoidText: string;
  note: string;
}

export interface GuideStep {
  number: number;
  id: string;
  shortTitle: string;
  title: string;
  goal: string;
  description: string;
  checklist: readonly string[];
  tipTitle: string;
  tipBody: string;
  wordingPair?: GuideWordingPair;
  contactRows?: readonly GuideContactRow[];
  followUpTemplate?: { subject: string; body: string };
  escalationLadder?: readonly string[];
  showDraftBuilder?: boolean;
}

export const COMPLAINT_GUIDE_STEPS: readonly GuideStep[] = [
  {
    number: 1,
    id: 'step-identify',
    shortTitle: 'Identify Issue',
    title: 'Step 1: Identify & Classify the Issue',
    goal: 'Clearly define what went wrong, where it is located, and how urgent it is.',
    description:
      'Before writing a message, pause for a minute to observe the exact problem. Accurate triage helps staff distinguish a safety hazard from a routine upkeep request.',
    checklist: [
      'Pick the clearest category (plumbing, electrical, maintenance, security, cleanliness, noise, parking, or other).',
      'Identify the exact location using permanent landmarks (tower, floor, unit, bay, or pillar).',
      'Assess urgency honestly: safety/active damage (Urgent/High), daily disruption (Medium), or cosmetic/policy (Low).',
      'Check if the issue affects just your unit or neighboring apartments too.',
    ],
    tipTitle: 'Honest urgency builds trust',
    tipBody:
      'Labeling routine issues as "URGENT" slows down real emergencies like active leaks or loose lobby handrails. Reserve Urgent for immediate safety risks or active damage.',
  },
  {
    number: 2,
    id: 'step-evidence',
    shortTitle: 'Collect Evidence',
    title: 'Step 2: Collect Clear, Safe Evidence',
    goal: 'Gather factual proof so technicians and managers can diagnose accurately on the first visit.',
    description:
      'A single well-lit photo and an accurate timestamp can replace three rounds of back-and-forth calls. Always prioritize personal safety and neighbor privacy.',
    checklist: [
      'Take one wide photo showing context/landmarks and one close-up of the issue.',
      'Record the exact date, start time, and duration (especially for noise or power trips).',
      'Note prior ticket IDs if this is a repeat complaint.',
      'Never touch exposed wires, open electrical panels, or photograph neighbors without consent.',
    ],
    tipTitle: 'Compare changes over time',
    tipBody:
      'For damp patches or seepage, take one dated photo immediately and a second photo 24 hours later to show objectively whether the issue is spreading.',
  },
  {
    number: 3,
    id: 'step-write',
    shortTitle: 'Write Respectfully',
    title: 'Step 3: Write a Calm, Respectful Complaint',
    goal: 'Use a clear five-part structure: What, Where, When, Impact, and a Polite Request.',
    description:
      'Maintenance teams and committee volunteers respond faster to specific, respectful notes than frustrated generalizations. Keep sentences short, neutral, and focused on the fix.',
    checklist: [
      'Include a clear subject line with the issue type and location.',
      'State only observable facts—avoid blaming neighbors or staff before inspection.',
      'Mention any temporary precautions you already took (e.g., bowl under sink).',
      'End with one clear requested action and preferred access window.',
    ],
    tipTitle: 'Use the 5-part formula',
    tipBody:
      'Subject + Observed fact + Exact location & time + Practical impact + Polite ask. Aim for 3 to 5 clear sentences.',
    wordingPair: {
      goodLabel: 'Respectful & actionable',
      goodText:
        'Since 8:00 AM, the blue dry-waste bins at Block D rear station remain full past pickup and cartons are spilling onto the path. Could housekeeping clear them before evening? Thank you.',
      avoidLabel: 'Vague & confrontational',
      avoidText:
        'Nobody cleans anything around here! The whole place is disgusting—do your job!',
      note: 'Specific, courteous wording directs the right crew immediately and maintains goodwill.',
    },
    showDraftBuilder: true,
  },
  {
    number: 4,
    id: 'step-submit',
    shortTitle: 'Submit Right',
    title: 'Step 4: Submit to the Correct Person',
    goal: 'Route your complaint to the team that can act directly—instead of public chat groups.',
    description:
      'Sending an urgent security issue into an informal resident chat often delays action. Match the issue type to the responsible desk for the fastest turnaround.',
    checklist: [
      'Send the ticket through the official resident portal, email, or helpdesk register.',
      'Keep private phone numbers, license plates, and gate PINs out of public groups.',
      'Ask for a ticket or reference number when reporting by phone.',
      'Attach your supporting photos once instead of splitting details across multiple chats.',
    ],
    tipTitle: 'One ticket, one clear thread',
    tipBody:
      'Posting the same request across phone, WhatsApp, and email creates duplicate tickets and confusion. Keep updates in one official thread whenever possible.',
    contactRows: [
      {
        issueType: 'Blocked bay, noise right now, gate/RFID outage',
        firstContact: 'Main Gate Security Desk',
        typicalWindow: '15–45 minutes',
      },
      {
        issueType: 'Minor plumbing, lighting, door hardware',
        firstContact: 'Maintenance Helpdesk / Duty Technician',
        typicalWindow: '24–48 hours',
      },
      {
        issueType: 'Skipped garbage pickup, lobby spills, chute odors',
        firstContact: 'Housekeeping Supervisor',
        typicalWindow: '4–12 hours',
      },
      {
        issueType: 'Inter-floor seepage, elevator AMC, vendor delays',
        firstContact: 'Facility / Estate Manager',
        typicalWindow: '1–2 business days',
      },
      {
        issueType: 'Repeat bylaw issues, multi-unit faults, budgets',
        firstContact: 'Association Committee Secretary',
        typicalWindow: '3–7 business days',
      },
    ],
  },
  {
    number: 5,
    id: 'step-track',
    shortTitle: 'Track Response',
    title: 'Step 5: Track Progress & Follow Up Politely',
    goal: 'Stay informed without losing track of ticket IDs, promised dates, or partial repairs.',
    description:
      'Good tracking turns frustrating open loops into clear timelines. Give each desk its reasonable response window before sending a brief, courteous status check.',
    checklist: [
      'Save the ticket ID, submission date, and name of the assigned supervisor.',
      'Wait for the standard window before following up (Urgent: 1 hr · High: 12 hrs · Routine: 48 hrs).',
      'Check that a fix actually holds (e.g., dry ceiling after 48–72 hours) before agreeing to close.',
      'Thank staff once resolved—closing the loop encourages responsive service.',
    ],
    tipTitle: 'Reference the original ticket ID',
    tipBody:
      'A short reply on the same thread referencing your ticket ID lets managers immediately see the history without asking you to repeat everything.',
    followUpTemplate: {
      subject: 'Follow-up on Ticket #<ID> — <Short Issue & Location>',
      body: 'Hello Team,\n\nI am checking in politely regarding Ticket #<ID> submitted on <DATE> for <ISSUE & LOCATION>. Could you please share the current status and expected visit or completion window?\n\nThank you for the update.',
    },
  },
  {
    number: 6,
    id: 'step-escalate',
    shortTitle: 'Escalate Fairly',
    title: 'Step 6: Escalate Fairly When Necessary',
    goal: 'Move unresolved issues upward calmly using documented facts and fair timelines.',
    description:
      'Escalation is not an argument—it is a structured way to bring visibility when routine steps stall or affect multiple residents. Keep the tone collaborative and solution-focused.',
    checklist: [
      'Confirm the initial response window has genuinely passed without an update.',
      'Summarize the full timeline in 3–4 bullet points with dates and ticket numbers.',
      'Gather consent before including any neighboring unit numbers in a group escalation.',
      'Ask for one concrete next step (inspection date, vendor quote, or committee agenda slot).',
    ],
    tipTitle: 'Fair escalation protects everyone',
    tipBody:
      'Committee members are often volunteers managing dozens of community needs. Presenting a calm, organized summary makes it far easier for them to approve lasting fixes.',
    escalationLadder: [
      'Level 1 — Frontline Desk: Log the original ticket with clear evidence and wait for the standard SLA window.',
      'Level 2 — Facility / Estate Manager: Send a concise follow-up referencing the ticket ID and requesting a scheduled date.',
      'Level 3 — Association Committee Secretary: Share a neutral timeline summary if unresolved after two follow-ups or affecting safety.',
      'Level 4 — Formal Committee Meeting Agenda: Request the recurring issue (with vendor quotes or multi-unit logs) be added to the next meeting agenda.',
    ],
  },
];
