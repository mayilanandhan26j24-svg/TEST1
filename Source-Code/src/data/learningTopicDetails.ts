import type { LearningTopicDetail } from '@/types';

export const LEARNING_TOPIC_DETAILS: Record<string, LearningTopicDetail> = {
  'topic-plumbing-leak': {
    overview:
      'Minor dripping faucets, weeping angle valves, and slow kitchen drains are among the most common apartment maintenance complaints. While they rarely qualify as emergencies, reporting them clearly prevents cabinet swelling, mold growth, and higher water bills.',
    commonCauses: [
      'Worn rubber washers, O-rings, or loose compression nuts inside under-sink joints.',
      'Grease, soap residue, or food scraps partially blocking the P-trap.',
      'Aging flexible braided hoses experiencing pressure spikes.',
      'Faulty cartridge inside mixer taps causing continuous slow dripping.',
    ],
    recommendedActions: [
      'Turn off the local angle valve under the sink if dripping speeds up.',
      'Place a shallow bowl or towel underneath to protect wooden cabinetry.',
      'Clear items stored under the sink so the plumber can inspect immediately.',
      'Avoid pouring harsh chemical drain openers before notifying maintenance.',
    ],
    communicationTips: [
      'Name the exact room and fixture (e.g., kitchen sink vs. guest bath basin).',
      'Clarify whether the leak occurs continuously or only while water runs.',
      'Mention preferred access times so maintenance can schedule in one visit.',
    ],
    evidenceChecklist: [
      'Clear well-lit photo of the dripping joint or standing water.',
      'Close-up photo of the fixture model or under-sink valve setup.',
      'Date and approximate time you first noticed the issue.',
      'Note confirming whether the nearby wall or cabinet feels damp.',
    ],
    escalationSteps: [
      'Submit a standard plumbing ticket through the building maintenance desk.',
      'Follow up with the facility supervisor if no visit window is shared within 48 hours.',
      'Escalate to high priority if dripping intensifies or reaches electrical sockets.',
    ],
    exampleMessage: {
      subject: 'Slow drainage and minor drip under kitchen sink — Block B, Unit 204',
      body: 'Hello Maintenance Team,\n\nSince yesterday evening, the kitchen sink in Block B, Unit 204 drains slowly and drips steadily from the under-sink P-trap while running water. I have placed a bowl underneath and cleared the cabinet for access. The shut-off valve is currently dry.\n\nCould a plumber inspect this during standard daytime hours (10:00 AM–5:00 PM)? Thank you.',
    },
    relatedTopicIds: ['topic-ceiling-seepage', 'topic-multi-unit-escalation'],
  },
  'topic-ceiling-seepage': {
    overview:
      'Ceiling seepage occurs when water migrates through the slab from an upper apartment, terrace drain, or concealed riser pipe. Because both units and shared building plumbing may be involved, calm factual documentation is essential.',
    commonCauses: [
      'Cracked bathroom tile grout or failed silicone sealant around floor traps.',
      'Hidden leakage in concealed hot/cold pipes running inside the slab.',
      'Blocked rainwater downpipes or terrace waterproofing wear.',
      'Overflowing wash-area drains in the apartment directly above.',
    ],
    recommendedActions: [
      'Keep affected ceiling lights or fans switched off if dampness approaches wiring.',
      'Move electronics, linens, and storage away from the dripping area.',
      'Do not scrape or repaint over wet plaster until the source is completely dry.',
      'Ask management to coordinate a joint inspection with the unit above.',
    ],
    communicationTips: [
      'Avoid blaming upstairs neighbors before the plumber identifies the source.',
      'Use objective measurements (e.g., "about 25 cm wide") instead of vague alarm.',
      'Keep all updates on one ticket thread so the committee has a clear timeline.',
    ],
    evidenceChecklist: [
      'Dated wide photo showing the damp patch relative to walls and lights.',
      'Close-up photo showing bubbling paint, staining, or active droplets.',
      'Follow-up photo 24 hours later to document whether the patch is spreading.',
      'Note of peak times when moisture appears (e.g., after morning showers).',
    ],
    escalationSteps: [
      'Report immediately as a high-priority plumbing inspection request.',
      'Request a joint check between your flat, the upper unit, and the building plumber.',
      'If unresolved after 72 hours, escalate in writing to the association secretary with dated photos.',
      'Request a waterproofing vendor quote if the leak stems from a common riser or terrace.',
    ],
    exampleMessage: {
      subject: 'Ceiling seepage check requested — Block B, Unit 302 master bathroom',
      body: 'Hello Facility Manager,\n\nI noticed a damp patch roughly 25 cm across on the master bathroom ceiling of Unit 302, directly below Unit 402’s shower zone. Paint has started to peel since Monday, though no water has reached the light fixture yet.\n\nCould the plumbing team schedule a joint inspection with Unit 402 to locate the source? I have dated photos ready to share. Thank you.',
    },
    relatedTopicIds: ['topic-plumbing-leak', 'topic-multi-unit-escalation'],
  },
  'topic-corridor-lighting': {
    overview:
      'Well-lit corridors, lobbies, and stairwells directly protect residents during evening hours and power transitions. Clear location details help electricians replace faulty bulbs, ballasts, or motion sensors quickly.',
    commonCauses: [
      'End-of-life LED panels or fluorescent tubes in high-use walkways.',
      'Faulty occupancy/motion sensors failing to trigger at low light.',
      'Loose wiring terminals or tripped lighting circuit breakers.',
      'Timer relay drift keeping dusk-to-dawn lights off too late.',
    ],
    recommendedActions: [
      'Note the exact wing, floor, and nearest apartment numbers.',
      'Use your phone flashlight when passing dark stair landings.',
      'Do not attempt to open ceiling fixtures or reset locked electrical panels.',
      'Report flickering lights promptly since they often fail completely within days.',
    ],
    communicationTips: [
      'Reference permanent landmarks (e.g., "between Units 305 and 307").',
      'State clearly if the light is completely off, dim, or flickering continuously.',
      'Mention safety impact for seniors, children, or night-shift commuters.',
    ],
    evidenceChecklist: [
      'Evening photo showing the darkened corridor or stairwell section.',
      'Floor, block/tower, and nearest unit or exit label.',
      'Time of day when the fixture failed to turn on.',
      'Confirmation of whether neighboring corridor lights still work.',
    ],
    escalationSteps: [
      'Log a maintenance/electrical request with the exact floor and landmark.',
      'Remind the facility desk if the stairwell remains dark past 24 hours.',
      'Ask the security supervisor for temporary walkway lighting if an exit stair is affected.',
    ],
    exampleMessage: {
      subject: 'Corridor lights out — Tower A, 3rd Floor East Wing',
      body: 'Hello Maintenance Team,\n\nTwo ceiling lights outside Units 305–307 on the 3rd floor east wing (near Stairwell B) have remained off since Tuesday evening. Neighboring lights on the same floor are working normally.\n\nBecause the stairwell entrance is dark after 6:30 PM, could an electrician inspect and replace the fixtures soon? Thank you.',
    },
    relatedTopicIds: ['topic-breaker-tripping', 'topic-handrail-safety'],
  },
  'topic-breaker-tripping': {
    overview:
      'Repeated circuit breaker trips interrupt daily routines and can signal overloaded lines, moisture ingress, or failing panel components. Recording exact timings lets electricians troubleshoot safely without guesswork.',
    commonCauses: [
      'Simultaneous high-load appliances exceeding shared sub-panel capacity.',
      'Moisture entering junction boxes, outdoor lights, or pump starters.',
      'Loose lugs or aging MCB/ELCB breakers overheating under normal load.',
      'Intermittent short circuit inside a shared corridor or lift-room line.',
    ],
    recommendedActions: [
      'Stop resetting a breaker if it trips immediately again—wait for a technician.',
      'Switch off non-essential heavy appliances before inspecting load.',
      'Leave the area immediately and call emergency maintenance if you smell burning.',
      'Log exact times and weather conditions (e.g., heavy rain) for each trip.',
    ],
    communicationTips: [
      'Share patterns clearly (frequency, time of day, units affected).',
      'Distinguish between your internal flat breaker and the common floor panel.',
      'Escalate odor, sparks, or warm panel doors as urgent safety issues.',
    ],
    evidenceChecklist: [
      'Log of at least two outage timestamps and durations.',
      'Photo of the tripped panel door or indicator label (taken safely, do not touch).',
      'List of neighboring flats reporting the same interruption.',
      'Note of whether rain or DG backup switching coincided with the trip.',
    ],
    escalationSteps: [
      'Report active power loss immediately to the duty electrician or security desk.',
      'Submit a written ticket summarizing recurring timestamps for root-cause inspection.',
      'Escalate to the facility manager if tripping repeats twice in one week.',
    ],
    exampleMessage: {
      subject: 'Recurring sub-panel trip — Block A, 2nd Floor',
      body: 'Hello Electrical Team,\n\nThe common AC sub-panel serving Block A, Floor 2 tripped twice today (2:05 PM and 4:40 PM) under normal daytime load. Units 201 and 202 were both affected. No burning odor or sparks were observed.\n\nCould an electrician inspect the breaker and load balance? Thanks for your prompt help.',
    },
    relatedTopicIds: ['topic-corridor-lighting', 'topic-multi-unit-escalation'],
  },
  'topic-elevator-delay': {
    overview:
      'Elevators are critical for accessibility, seniors, families with strollers, and daily commuting. Supplying the exact lift ID, floor, and behavior helps service technicians catch intermittent faults efficiently.',
    commonCauses: [
      'Dust or misalignment blocking optical door safety sensors.',
      'Worn door-track rollers causing slow closure or repeated re-opening.',
      'Button panel contact wear causing stuck or unregistered floor calls.',
      'Temporary power changeover resets affecting lift controller syncing.',
    ],
    recommendedActions: [
      'Note the exact tower name and cabin number displayed near the buttons.',
      'Avoid forcing closing doors open with bags or hands repeatedly.',
      'Alert the security desk immediately if a door fails to close or jerks while stopping.',
      'Advise neighbors with mobility needs if an alternate lift is functioning smoothly.',
    ],
    communicationTips: [
      'Describe exact behavior (pause duration, beep, floor skipped).',
      'Mention whether passengers can still exit smoothly and safely.',
      'Avoid alarming language unless someone is trapped or doors open unsafely.',
    ],
    evidenceChecklist: [
      'Tower/block name and official lift number (e.g., Passenger Lift #2).',
      'Specific floor(s) where the delay or error code occurred.',
      'Short description or photo of any error code on the display.',
      'Date and approximate time observed.',
    ],
    escalationSteps: [
      'Report unsafe stopping or entrapment immediately via the intercom and gate desk.',
      'Log intermittent door/button faults with the building maintenance team.',
      'Request an AMC vendor log update from the facility manager if unresolved in 48 hours.',
    ],
    exampleMessage: {
      subject: 'Door sensor delay — Tower C Passenger Lift #2, Floor 5',
      body: 'Hello Facility Team,\n\nTower C Passenger Lift #2 pauses for roughly 10 seconds before closing on Floor 5 and emits repeated beeping, even when the doorway is clear. First noticed Tuesday at 8:30 AM. The lift operates normally on other floors.\n\nPlease have the elevator technician check and clean the Floor 5 door sensor. Thank you.',
    },
    relatedTopicIds: ['topic-handrail-safety', 'topic-move-in-approval'],
  },
  'topic-handrail-safety': {
    overview:
      'Loose handrails, cracked tiles, and uneven entry ramps pose immediate slip-or-fall hazards—especially for children, seniors, and visitors. Fast, landmark-specific reporting lets staff secure the zone promptly.',
    commonCauses: [
      'Anchor bolts loosening in concrete or masonry over years of daily use.',
      'Water seepage corroding outdoor railing brackets.',
      'Heavy moving trolleys chipping tile corners or lobby edges.',
      'Faded anti-slip strips on wet ramps during rainy weather.',
    ],
    recommendedActions: [
      'Ask security to place a caution cone or temporary tape around sharp hazards.',
      'Use an alternate ramp or railing until maintenance verifies stability.',
      'Report even minor wobble early before a bracket detaches completely.',
      'Keep the photo clear enough to show surrounding landmarks.',
    ],
    communicationTips: [
      'Lead with the safety risk in the very first sentence.',
      'Give exact landmark references (entry gate, ramp, mailbox wall).',
      'Suggest temporary signage while awaiting hardware replacement.',
    ],
    evidenceChecklist: [
      'Wide photo showing the hazard and surrounding walkway.',
      'Close-up photo of the loose bracket, crack, or missing tile.',
      'Exact location (gate number, ramp, floor, or stairwell).',
      'Note on whether the walkway can remain open safely with a cone.',
    ],
    escalationSteps: [
      'Alert the facility supervisor or lobby security immediately for fall hazards.',
      'Follow up with a written maintenance ticket including photos.',
      'Escalate to the association committee if an unsafe exit ramp remains unaddressed after 24 hours.',
    ],
    exampleMessage: {
      subject: 'Safety hazard: Loose handrail bracket on Gate 1 lobby ramp',
      body: 'Hello Maintenance Team,\n\nThe lower handrail bracket on the main lobby access ramp beside Gate 1 wobbles noticeably when weight is applied. I noticed it today at 9:15 AM.\n\nCould staff place a temporary caution notice and schedule anchoring/repair soon to keep residents safe? Thank you.',
    },
    relatedTopicIds: ['topic-corridor-lighting', 'topic-elevator-delay'],
  },
  'topic-gate-intercom': {
    overview:
      'Reliable RFID readers, boom barriers, and intercoms keep residential communities secure without slowing down daily entry. Clear diagnostics help security vendors fix hardware faults without risking building access.',
    commonCauses: [
      'Reader power adapter drop or loose low-voltage cabling in basements.',
      'Deactivated or damaged individual resident RFID cards.',
      'Magnetic door strike misalignment preventing clean latching.',
      'Network dropouts disrupting intercom call routing to flats.',
    ],
    recommendedActions: [
      'Ask a neighbor to test their valid tag to distinguish card vs. reader failure.',
      'Never prop fire-rated or perimeter doors open unattended.',
      'Use the main staffed gate temporarily while a side reader is offline.',
      'Avoid sharing gate PINs or intercom passwords in public groups.',
    ],
    communicationTips: [
      'Clearly state whether multiple residents are affected or just one tag.',
      'Give exact pillar, basement level, or gate identifiers.',
      'Request a temporary guard verification procedure during repair.',
    ],
    evidenceChecklist: [
      'Door, gate, or basement pillar label (e.g., B1 Pillar B4).',
      'Date, time, and indicator light color/behavior (flashing red, blank).',
      'Confirmation of whether a second resident tag also failed.',
      'Impact on exit safety (ensure emergency exit remains unblocked).',
    ],
    escalationSteps: [
      'Alert the main gate security supervisor immediately.',
      'Submit a ticket to the estate manager for the access-control vendor.',
      'Follow up with the committee if perimeter access stays unsecured past 12 hours.',
    ],
    exampleMessage: {
      subject: 'Basement RFID reader offline — B1 pedestrian door near Pillar B4',
      body: 'Hello Security & Estate Team,\n\nSince 7:45 AM today, the RFID reader at the Basement 1 pedestrian door near Pillar B4 flashes red for valid resident tags (confirmed with two separate cards). Residents are currently using the lobby ramp.\n\nCould you arrange a vendor check and keep temporary monitoring in place? Thank you.',
    },
    relatedTopicIds: ['topic-reserved-parking', 'topic-handrail-safety'],
  },
  'topic-waste-pickup': {
    overview:
      'Timely, segregated waste handling prevents odors, pest issues, and blocked walkways. Constructive hygiene reports help housekeeping teams target the exact bin station quickly.',
    commonCauses: [
      'Vendor truck delays or missed morning collection shifts.',
      'Overflow after weekend gatherings or holiday move-ins.',
      'Mixed wet/dry waste forcing pickup crews to leave bins behind.',
      'Damaged bin lids or chutes allowing odors and strays.',
    ],
    recommendedActions: [
      'Verify the scheduled pickup window has actually passed before reporting.',
      'Keep household bags tied tightly and segregated by wet/dry type.',
      'Flatten cardboard boxes rather than placing them around bin bases.',
      'Alert housekeeping immediately if liquids leak onto walkways.',
    ],
    communicationTips: [
      'Specify exact block, rear station, or floor waste room.',
      'Name the bin category (wet, dry, recycling, or bulk cartons).',
      'Keep phrasing respectful and solution-focused for groundkeeping staff.',
    ],
    evidenceChecklist: [
      'Photo showing the overflowing or unemptied bin station.',
      'Exact station label (e.g., Block D rear collection point).',
      'Scheduled pickup time that was missed.',
      'Note of any odor, spillage, or pest activity.',
    ],
    escalationSteps: [
      'Message the housekeeping supervisor with the station name and bin type.',
      'Open a formal ticket if skipped pickups happen two days in a row.',
      'Suggest bin capacity review or signage updates at the next community meeting.',
    ],
    exampleMessage: {
      subject: 'Missed dry-waste pickup — Block D rear collection station',
      body: 'Hello Housekeeping Team,\n\nThe blue dry-waste bins at Block D’s rear collection point were not emptied during this morning’s 8:00 AM round and are currently overflowing onto the walkway.\n\nCould a team clear the bins and sweep the area before evening? Thank you for the support.',
    },
    relatedTopicIds: ['topic-move-in-approval', 'topic-handrail-safety'],
  },
  'topic-reserved-parking': {
    overview:
      'Parking disputes are common in dense apartment complexes and can quickly turn tense if handled emotionally. Reporting neutrally through security keeps relationships respectful and resolves blocked bays faster.',
    commonCauses: [
      'Visitors unfamiliar with designated guest parking zones.',
      'Faded bay numbers, dim basement lights, or missing signage.',
      'Overnight deliveries or contractor vehicles temporarily overstaying.',
      'Duplicate or outdated resident sticker records at the gate.',
    ],
    recommendedActions: [
      'Verify your assigned bay number and level before reporting.',
      'Contact the gate security desk rather than confronting owners directly.',
      'Request a temporary alternate slot if your bay stays blocked urgently.',
      'Keep private phone numbers and license photos off public resident chats.',
    ],
    communicationTips: [
      'Use neutral vehicle cues (type, color, sticker present/absent).',
      'Lead with the bay number and exact observation start time.',
      'Ask security politely to trace the owner via the visitor log.',
    ],
    evidenceChecklist: [
      'Bay number, basement/stilt level, and nearest pillar.',
      'Timestamp when you first saw the bay occupied.',
      'Neutral vehicle description and whether a resident sticker is visible.',
      'Note if the vehicle blocks a fire lane or exit ramp.',
    ],
    escalationSteps: [
      'Call security at the main gate for immediate visitor-register tracing.',
      'Log a written incident note if the bay remains blocked past 30 minutes.',
      'Escalate repeat offenders to the association office for formal bylaw reminders.',
    ],
    exampleMessage: {
      subject: 'Unauthorized vehicle in reserved bay A-12 — Basement 1',
      body: 'Hello Security Team,\n\nA silver hatchback without a resident parking sticker has been parked in my assigned bay A-12 (Basement 1, near Pillar 4) since 6:30 PM.\n\nCould you check the visitor entry register and request the owner to move it to a guest bay? Thank you.',
    },
    relatedTopicIds: ['topic-gate-intercom', 'topic-quiet-hours'],
  },
  'topic-quiet-hours': {
    overview:
      'Shared walls and slabs mean everyday noise travels easily, especially late at night. Factual complaints grounded in community quiet-hour policies resolve issues calmly without escalating neighbor disputes.',
    commonCauses: [
      'Contractors continuing drilling or hammering beyond permitted hours.',
      'Balcony gatherings or loud speaker bass traveling vertically.',
      'Moving heavy furniture late at night without protective pads.',
      'Unserviced rooftop fans, gym drops, or backup generators vibrating.',
    ],
    recommendedActions: [
      'Check the community quiet-hours schedule (often 10:00 PM–7:00 AM).',
      'Keep a brief calm log if the noise recurs over several nights.',
      'Route late-night disruptions through the security desk rather than knocking angrily.',
      'Note whether the noise sounds mechanical (lift/pump) vs. residential.',
    ],
    communicationTips: [
      'Focus on time, sound type, and sleep/work impact—not accusations.',
      'Avoid identifying neighbors publicly on community chat groups.',
      'Acknowledge one-off celebrations politely while setting clear cutoff expectations.',
    ],
    evidenceChecklist: [
      'Exact date, start time, and end time of the disturbance.',
      'Description of the noise (drilling, bass music, dragging, humming).',
      'Approximate floor/wing direction (without guessing if unsure).',
      'Prior ticket references if it is a repeat concern.',
    ],
    escalationSteps: [
      'Call the night security desk for a polite real-time check during quiet hours.',
      'File a written report with the association office for repeated violations.',
      'Request formal committee mediation using the community bylaws if unresolved.',
    ],
    exampleMessage: {
      subject: 'Power drilling reported past quiet hours — Block A, 4th Floor West',
      body: 'Hello Association Office,\n\nOn Thursday between 9:40 PM and 10:15 PM, intermittent power drilling was audible from the 4th floor west wing, past the community’s 9:00 PM renovation cutoff.\n\nCould the desk kindly send a polite reminder about approved work hours? Thank you for helping keep evenings restful.',
    },
    relatedTopicIds: ['topic-move-in-approval', 'topic-reserved-parking'],
  },
  'topic-move-in-approval': {
    overview:
      'Advance notice for move-ins, bulky deliveries, and minor renovations protects shared elevators, keeps corridors clear, and prevents unexpected association penalties.',
    commonCauses: [
      'Last-minute furniture deliveries arriving without service-lift bookings.',
      'Movers parking trucks across fire lanes or main entry ramps.',
      'Contractors starting drilling without checking approved daytime windows.',
      'Unclear security pass procedures delaying vendors at the gate.',
    ],
    recommendedActions: [
      'Submit approval requests 48–72 hours before the scheduled date.',
      'Confirm permitted moving/renovation hours and refundable deposit rules.',
      'Request protective mats inside the service lift for heavy items.',
      'Share the gate pass and supervisor contact with your vendor ahead of time.',
    ],
    communicationTips: [
      'List exact start/end times, truck size, and vendor name in one message.',
      'Confirm who will supervise the work on site during delivery hours.',
      'Ask for written confirmation so security at the gate has matching records.',
    ],
    evidenceChecklist: [
      'Unit number, move/work date, and preferred time window.',
      'Service lift booking requirement and vehicle type.',
      'Vendor/mover company name and supervisor phone number.',
      'Acknowledgment of community debris-disposal and quiet-hour rules.',
    ],
    escalationSteps: [
      'Send the request to the estate manager or resident portal at least 2 days ahead.',
      'Call the office if written approval has not arrived 24 hours prior.',
      'Coordinate directly with the gate supervisor on the morning of arrival.',
    ],
    exampleMessage: {
      subject: 'Service lift booking & move-in pass — Unit 108, Saturday',
      body: 'Hello Estate Management,\n\nI would like to request a move-in gate pass and service-lift booking for Unit 108 this Saturday from 9:00 AM to 1:00 PM. One medium box truck will be unloading household furniture.\n\nPlease confirm any protective-padding rules or deposit forms required in advance. Thank you.',
    },
    relatedTopicIds: ['topic-elevator-delay', 'topic-quiet-hours'],
  },
  'topic-multi-unit-escalation': {
    overview:
      'When several apartments face the same recurring fault—like low morning water pressure or stack-wide seepage—combining facts into one structured summary helps committees approve lasting fixes instead of patching symptoms.',
    commonCauses: [
      'Aging riser pipes, main valves, or booster pumps serving an entire stack.',
      'Unresolved vendor handoffs closing duplicate tickets prematurely.',
      'Lack of consolidated timestamps hiding systemic peak-hour failures.',
      'Fragmented complaints sent across phone calls, chats, and emails.',
    ],
    recommendedActions: [
      'Gather dates, unit numbers (with permission), and prior ticket IDs in one table.',
      'Group symptoms by time of day to expose shared pressure or load patterns.',
      'Appoint one calm resident point of contact to coordinate updates.',
      'Request a specific deliverable (inspection report, quote, or target fix date).',
    ],
    communicationTips: [
      'Keep the tone collaborative—focus on shared resolution, not frustration.',
      'Summarize the problem in 3 sentences before listing detailed ticket history.',
      'Propose a reasonable follow-up date (e.g., 7 business days) for an update.',
    ],
    evidenceChecklist: [
      'List of affected flats (with each resident’s consent to be included).',
      'Chronological log of prior ticket numbers and dates.',
      'Observed peak times and measurable impact (e.g., zero flow on floors 4–5).',
      'Photos or short video clips illustrating the recurring issue.',
    ],
    escalationSteps: [
      'Send the consolidated summary to the facility manager requesting root-cause review.',
      'Share the same summary with the association committee secretary if unresolved.',
      'Ask to add the item to the upcoming monthly committee meeting agenda.',
    ],
    exampleMessage: {
      subject: 'Consolidated escalation: Low morning water pressure — Stack 3 (203–503)',
      body: 'Hello Committee & Estate Manager,\n\nOver the past seven days, four units along Stack 3 (Units 203, 303, 403, and 503) have experienced recurring low water pressure between 7:00 AM and 8:30 AM. Individual tickets (#412, #419, #427) were closed after temporary resets.\n\nWith the residents’ consent, I have compiled the timestamps below and kindly request a booster-pump and stack-valve inspection with a target update by next Friday. Thank you.',
    },
    relatedTopicIds: ['topic-ceiling-seepage', 'topic-breaker-tripping'],
  },
};
