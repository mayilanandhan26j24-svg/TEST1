import type { ComplaintScenarioDetail } from '@/types';

export const COMPLAINT_SCENARIO_DETAILS: Record<string, ComplaintScenarioDetail> = {
  'ex-kitchen-sink-leak': {
    severitySummary:
      'Medium severity: localized drip with no flooding or electrical exposure, but delay could swell wooden under-sink cabinetry.',
    timeline: [
      {
        time: 'Day 1 · 7:45 PM',
        stage: 'Issue Observed',
        detail: 'Resident spots slow draining and light dripping under the kitchen P-trap after washing dishes.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 8:05 PM',
        stage: 'Ticket Submitted',
        detail: 'Written plumbing request sent with fixture name, bowl safeguard note, and preferred visit window.',
        status: 'reported',
      },
      {
        time: 'Day 2 · 9:15 AM',
        stage: 'Assigned to Plumber',
        detail: 'Facility desk assigns the building plumber with rubber washer spares and a drain snake.',
        status: 'in_progress',
      },
      {
        time: 'Day 2 · 11:20 AM',
        stage: 'Repair Completed',
        detail: 'P-trap disassembled, grease buildup cleared, worn gasket replaced, and joints re-tightened.',
        status: 'action',
      },
      {
        time: 'Day 2 · 11:45 AM',
        stage: 'Verified & Closed',
        detail: 'Hot and cold water run continuously for 5 minutes with zero leakage; ticket closed with resident sign-off.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (Unit 204)', responsibility: 'Reported clear symptoms, protected cabinet base, and ensured daytime access.' },
      { role: 'Facility Helpdesk', responsibility: 'Triaged urgency accurately and dispatched plumbing support next morning.' },
      { role: 'Building Plumber', responsibility: 'Cleared partial blockage, replaced worn washer, and tested flow pressure.' },
    ],
    evidenceUsed: [
      'Well-lit photo showing moisture forming at the P-trap slip nut.',
      'Close-up photo confirming the shut-off valve remained dry.',
      'Note specifying onset time and daytime access window (10:00 AM–5:00 PM).',
    ],
    communicationApproach: [
      'Named the exact room and fixture so no follow-up clarification was needed.',
      'Stated clearly that the drip only occurred while water ran, avoiding false urgency.',
      'Shared preventive steps already taken (cabinet cleared, bowl placed).',
    ],
    resolutionProcess: [
      'Shut off local kitchen supply line briefly for safe inspection.',
      'Detached P-trap assembly and flushed accumulated grease and food debris.',
      'Installed fresh rubber compression washer and tightened couplings evenly.',
      'Ran a full sink discharge test and wiped cabinet base completely dry.',
    ],
    finalOutcome:
      'Drainage returned to normal speed and the under-sink cabinet remained completely dry within 16 hours of reporting. Resident saved the example for future minor plumbing checks.',
  },
  'ex-ceiling-seepage': {
    severitySummary:
      'High severity: active inter-floor moisture risks damaging ceiling plaster, adjacent paint, and nearby lighting wiring if left unchecked.',
    timeline: [
      {
        time: 'Day 1 · 8:20 AM',
        stage: 'Damp Patch Noticed',
        detail: 'Unit 302 resident spots a ~25 cm damp stain with bubbling paint directly beneath Unit 402’s shower.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 9:00 AM',
        stage: 'High-Priority Ticket Logged',
        detail: 'Dated wide and close-up photos submitted with a calm request for joint inspection.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 2:10 PM',
        stage: 'Joint Inspection Scheduled',
        detail: 'Facility manager notifies Unit 402 politely and schedules the plumber with both residents.',
        status: 'in_progress',
      },
      {
        time: 'Day 2 · 10:30 AM',
        stage: 'Root Cause Repaired',
        detail: 'Cracked grout around Unit 402’s floor trap identified; trap resealed with waterproof silicone and tile grout.',
        status: 'action',
      },
      {
        time: 'Day 5 · 4:00 PM',
        stage: 'Dry-Check & Closure',
        detail: 'Follow-up check confirms patch stopped expanding and feels dry; repainting planned after full curing.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (Unit 302)', responsibility: 'Documented patch size with dated photos without blaming upstairs neighbors.' },
      { role: 'Resident (Unit 402)', responsibility: 'Cooperated calmly with inspection and temporarily paused shower use during sealing.' },
      { role: 'Facility Manager', responsibility: 'Mediated neutrally between both apartments and documented warranty terms.' },
      { role: 'Building Plumber', responsibility: 'Performed dye/water test, located cracked grout, and completed waterproofing.' },
    ],
    evidenceUsed: [
      'Wide-angle dated photo showing distance between damp patch and ceiling light.',
      'Close-up photo capturing peeling paint texture.',
      '24-hour comparison photo proving patch growth after morning showers.',
    ],
    communicationApproach: [
      'Framed the message around joint technical inspection rather than accusing Unit 402.',
      'Included objective measurements (~25 cm) and electrical safety status.',
      'Kept all updates on one shared ticket thread for transparency.',
    ],
    resolutionProcess: [
      'Verified no active water reached the bathroom light circuit.',
      'Tested Unit 402 shower trap and surrounding tile joints using controlled water flow.',
      'Scraped loose grout, dried the seam, and applied waterproof epoxy grout + sealant.',
      'Monitored Unit 302 ceiling over 72 hours before authorizing touch-up painting.',
    ],
    finalOutcome:
      'Seepage stopped completely after resealing Unit 402’s floor trap. Neighbor relations stayed constructive, and Unit 302’s ceiling was cleared for repainting once dry.',
  },
  'ex-dark-stairwell': {
    severitySummary:
      'High severity: dark stairwell landings create an immediate evening trip-and-fall hazard for seniors, children, and returning residents.',
    timeline: [
      {
        time: 'Day 1 · 6:50 PM',
        stage: 'Hazard Identified',
        detail: 'Two East Wing LED fixtures outside Units 305–307 fail to turn on after dusk.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 7:05 PM',
        stage: 'Ticket Submitted',
        detail: 'Electrical request logged noting floor, wing, Stairwell B landmark, and unaffected neighbors.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 7:30 PM',
        stage: 'Interim Precaution',
        detail: 'Security confirms adjacent corridor lights remain bright and flags entry for evening patrol check.',
        status: 'in_progress',
      },
      {
        time: 'Day 2 · 9:45 AM',
        stage: 'Fixtures Replaced',
        detail: 'Duty electrician confirms burnt LED drivers and replaces both ceiling panels.',
        status: 'action',
      },
      {
        time: 'Day 2 · 6:30 PM',
        stage: 'Evening Verification',
        detail: 'Security checks stairwell lighting at dusk; full illumination restored and ticket closed.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (3rd Floor)', responsibility: 'Reported exact wing, unit markers, and evening safety risk.' },
      { role: 'Duty Electrician', responsibility: 'Tested power supply, ruled out breaker fault, and swapped failed LED units.' },
      { role: 'Security Team', responsibility: 'Completed dusk safety walkthrough to verify visibility.' },
    ],
    evidenceUsed: [
      'Evening smartphone photo showing dim stairwell landing.',
      'Exact landmark note ("outside Units 305–307 near Stairwell B").',
      'Confirmation that adjacent corridor lights functioned normally.',
    ],
    communicationApproach: [
      'Pinpointed exact permanent landmarks so the electrician went straight to the right wing.',
      'Highlighted resident fall risk clearly without dramatic phrasing.',
      'Included neighbor-light status to rule out a full-floor outage immediately.',
    ],
    resolutionProcess: [
      'Isolated the local corridor lighting circuit before opening ceiling housings.',
      'Checked incoming voltage with a multimeter and identified two failed LED drivers.',
      'Replaced both fixtures with matched warm-white energy-efficient panels.',
      'Verified automatic dusk-timer trigger during the evening patrol.',
    ],
    finalOutcome:
      'Both Stairwell B ceiling lights were replaced within 24 hours, eliminating the evening blind spot and improving safety across the 3rd-floor landing.',
  },
  'ex-elevator-door-sensor': {
    severitySummary:
      'Medium severity: lift remains operational and safe, but recurring delays bottleneck peak morning school and office traffic.',
    timeline: [
      {
        time: 'Day 1 · 8:30 AM',
        stage: 'Fault Observed',
        detail: 'Passenger Lift #2 pauses ~10 seconds with doors open on Floor 5 and emits warning beeps.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 8:50 AM',
        stage: 'Maintenance Ticket Logged',
        detail: 'Submitted with Tower C cabin label, Floor 5 reference, and note that other floors behave normally.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 11:15 AM',
        stage: 'Vendor Dispatched',
        detail: 'Facility manager notifies the AMC elevator contractor and shares exact fault symptoms.',
        status: 'in_progress',
      },
      {
        time: 'Day 2 · 2:00 PM',
        stage: 'Sensor Serviced',
        detail: 'Technician cleans dust from Floor 5 optical curtain strip and recalibrates door rail alignment.',
        status: 'action',
      },
      {
        time: 'Day 3 · 8:40 AM',
        stage: 'Peak-Hour Check',
        detail: 'Morning commute passes smoothly with zero door pauses; ticket resolved.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (Floor 5)', responsibility: 'Noted cabin number, exact floor, and symptom duration without forcing doors.' },
      { role: 'Facility Manager', responsibility: 'Logged AMC service call and verified service sheet completion.' },
      { role: 'Elevator AMC Technician', responsibility: 'Cleaned infrared safety curtain and tested Floor 5 door closing cycle.' },
    ],
    evidenceUsed: [
      'Exact cabin ID (Tower C Passenger Lift #2) and floor number (Floor 5).',
      'Observation confirming other floors operated normally.',
      'Approximate delay timing (~10 seconds) and audible beep note.',
    ],
    communicationApproach: [
      'Distinguished clearly between an inconvenience and an entrapment emergency.',
      'Mentioned unaffected floors so technicians narrowed down the landing sensor quickly.',
      'Used calm, reproducible observations rather than vague frustration.',
    ],
    resolutionProcess: [
      'Placed Lift #2 temporarily on inspection mode during low-traffic afternoon hours.',
      'Cleared debris and fine dust along the Floor 5 door sill and optical beam.',
      'Re-aligned door roller gap and verified smooth closing across 10 test trips.',
      'Logged maintenance entry in the elevator service book.',
    ],
    finalOutcome:
      'Normal door-closing rhythm returned on Floor 5 within 30 hours, easing morning commute congestion in Tower C without any downtime during peak hours.',
  },
  'ex-offline-rfid-reader': {
    severitySummary:
      'High severity: access-control outage disrupts secure resident entry and pushes pedestrians toward vehicle ramps.',
    timeline: [
      {
        time: 'Day 1 · 7:45 AM',
        stage: 'Outage Detected',
        detail: 'RFID reader at B1 pedestrian door near Pillar B4 flashes red for two valid resident tags.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 7:55 AM',
        stage: 'Security Alerted',
        detail: 'Resident informs main gate supervisor and files a written estate ticket with pillar code.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 8:15 AM',
        stage: 'Temporary Safeguard',
        detail: 'Security assigns periodic checks at the B1 door and directs residents safely via the lobby.',
        status: 'in_progress',
      },
      {
        time: 'Day 1 · 1:40 PM',
        stage: 'Hardware Reconnected',
        detail: 'Vendor technician replaces a corroded power connector and re-syncs the controller.',
        status: 'action',
      },
      {
        time: 'Day 1 · 2:10 PM',
        stage: 'Verified with Multiple Tags',
        detail: 'Three resident tags unlock the door cleanly on first tap; ticket closed.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Residents (B1 Commuters)', responsibility: 'Tested two separate valid tags to confirm a hardware outage and avoided propping doors.' },
      { role: 'Security Supervisor', responsibility: 'Provided immediate interim monitoring and verified safe latching.' },
      { role: 'Estate Manager', responsibility: 'Triggered priority vendor SLA callout.' },
      { role: 'Access-Control Vendor', responsibility: 'Replaced faulty connector and validated controller heartbeat.' },
    ],
    evidenceUsed: [
      'Door location identifier (Basement 1, Pillar B4).',
      'Light status description (flashing red on valid swipe).',
      'Verification from two separate resident access cards.',
    ],
    communicationApproach: [
      'Confirmed multi-card failure up front so vendor arrived knowing it was reader hardware.',
      'Requested temporary monitoring instead of asking staff to unlock the perimeter door.',
      'Kept private gate codes and unit card IDs out of public chat channels.',
    ],
    resolutionProcess: [
      'Tested reader power supply and detected intermittent voltage drop at the junction.',
      'Replaced corroded crimp connector and weather-sealed the enclosure.',
      'Rebooted door controller and verified auto-lock latch engagement.',
      'Confirmed valid tag access logs synced to the central security desk.',
    ],
    finalOutcome:
      'Basement pedestrian access was fully restored in under 7 hours with zero security gap or propped fire doors.',
  },
  'ex-missed-waste-pickup': {
    severitySummary:
      'Medium severity: hygiene and walkway obstruction risk if unemptied past evening, though contained to one outdoor station.',
    timeline: [
      {
        time: 'Day 1 · 11:00 AM',
        stage: 'Overflow Noticed',
        detail: 'Blue dry-waste bins at Block D rear station remain full past the 8:00 AM collection slot.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 11:10 AM',
        stage: 'Ticket Sent',
        detail: 'Polite request sent specifying dry-waste bins only (wet bins already cleared) and station landmark.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 12:30 PM',
        stage: 'Crew Dispatched',
        detail: 'Housekeeping supervisor assigns the afternoon utility cart team.',
        status: 'in_progress',
      },
      {
        time: 'Day 1 · 3:15 PM',
        stage: 'Bins Emptied & Swept',
        detail: 'Overflow cartons cleared, dry bins emptied, and surrounding walkway swept clean.',
        status: 'action',
      },
      {
        time: 'Day 1 · 3:40 PM',
        stage: 'Confirmed Clear',
        detail: 'Supervisor logs completion photo; station remains tidy before evening walk hours.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (Block D)', responsibility: 'Waited until scheduled window passed and separated dry vs. wet status clearly.' },
      { role: 'Housekeeping Supervisor', responsibility: 'Prioritized afternoon pickup and scheduled bin-lid check.' },
      { role: 'Cleaning Crew', responsibility: 'Emptied dry recycling bins, flattened cartons, and swept walkway.' },
    ],
    evidenceUsed: [
      'Station photo showing overflowing blue dry-waste bins.',
      'Clear mention that wet-waste bins were already emptied normally.',
      'Reference to the missed 8:00 AM collection window.',
    ],
    communicationApproach: [
      'Used appreciative, respectful language toward frontline housekeeping staff.',
      'Pinpointed exact station and waste category to prevent sending the wrong crew.',
      'Avoided sweeping generalizations about overall building cleanliness.',
    ],
    resolutionProcess: [
      'Assigned the afternoon recycling cart directly to Block D’s rear station.',
      'Bagged loose cartons separately and transferred dry waste to the main holding room.',
      'Swept stray paper scraps and sanitized lid handles.',
      'Updated next morning’s route checklist to prevent a repeat miss.',
    ],
    finalOutcome:
      'Block D’s collection station was cleared and swept in under 5 hours, restoring clean pedestrian access before evening.',
  },
  'ex-late-night-drilling': {
    severitySummary:
      'Medium severity: non-emergency disruption affecting sleep and rest, best resolved calmly via community quiet-hour bylaws.',
    timeline: [
      {
        time: 'Day 1 · 9:40 PM',
        stage: 'Noise Begins',
        detail: 'Intermittent power drilling starts on the 4th floor west wing past the 9:00 PM renovation cutoff.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 10:15 PM',
        stage: 'Time Log Completed',
        detail: 'Resident records exact duration (35 min) and calls security calmly rather than knocking angrily.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 10:25 PM',
        stage: 'Security Check',
        detail: 'Guard locates the active contractor crew and politely requests immediate shutdown.',
        status: 'action',
      },
      {
        time: 'Day 2 · 10:00 AM',
        stage: 'Bylaw Reminder Sent',
        detail: 'Association office emails approved renovation hours politely to the unit owner.',
        status: 'in_progress',
      },
      {
        time: 'Day 2 · 9:00 PM',
        stage: 'No Repeat Incident',
        detail: 'Evening remains quiet; ticket marked resolved with documentation retained.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (Block A)', responsibility: 'Kept a factual time log and routed the check through security instead of confronting neighbors.' },
      { role: 'Night Security Guard', responsibility: 'Delivered a calm, respectful cutoff reminder on the 4th floor.' },
      { role: 'Association Office', responsibility: 'Sent formal next-day reminder covering approved contractor work windows.' },
    ],
    evidenceUsed: [
      'Exact start/end timestamp window (9:40 PM–10:15 PM).',
      'Specific sound type (power drilling) and wing direction.',
      'Reference to the community’s 9:00 PM renovation cutoff rule.',
    ],
    communicationApproach: [
      'Focused on observable facts and bylaw cutoff rather than personal blame.',
      'Kept unit complaints out of public resident chat threads.',
      'Used calm phrasing centered on shared evening comfort.',
    ],
    resolutionProcess: [
      'Security confirmed the noise source and paused work immediately that evening.',
      'Office logged the incident date for accountability if repeated.',
      'Owner confirmed contractors would finish before 6:30 PM on subsequent days.',
    ],
    finalOutcome:
      'Drilling stopped within 10 minutes of alerting security, and subsequent renovation days remained strictly within approved daytime hours.',
  },
  'ex-reserved-parking-blocked': {
    severitySummary:
      'Medium severity: blocks an assigned resident slot without obstructing fire lanes; requires prompt but calm security tracing.',
    timeline: [
      {
        time: 'Day 1 · 6:30 PM',
        stage: 'Blocked Bay Found',
        detail: 'Resident discovers an unfamiliar silver hatchback without a sticker parked in Bay A-12.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 6:35 PM',
        stage: 'Security Desk Contacted',
        detail: 'Provided bay number, Basement 1 pillar reference, and neutral vehicle cues.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 6:48 PM',
        stage: 'Owner Traced',
        detail: 'Security matches entry time in visitor register to host apartment and places a polite call.',
        status: 'in_progress',
      },
      {
        time: 'Day 1 · 7:05 PM',
        stage: 'Vehicle Relocated',
        detail: 'Visitor apologizes and moves hatchback promptly to marked Guest Bay G-4.',
        status: 'action',
      },
      {
        time: 'Day 1 · 7:10 PM',
        stage: 'Bay Cleared',
        detail: 'Resident parks safely in Bay A-12; guard adds gentle reminder signage request.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident (Bay A-12)', responsibility: 'Verified assigned bay label and contacted gate security neutrally.' },
      { role: 'Security Team', responsibility: 'Traced visitor register quickly and guided vehicle to Guest Bay G-4.' },
      { role: 'Visitor & Host Unit', responsibility: 'Relocated vehicle promptly without conflict.' },
    ],
    evidenceUsed: [
      'Assigned bay ID (A-12) and nearest basement pillar (Pillar 4).',
      'Neutral vehicle descriptors (silver hatchback, no resident sticker).',
      'Exact observation start time (6:30 PM).',
    ],
    communicationApproach: [
      'Kept license plates and personal contact details off public chat groups.',
      'Asked security politely for register tracing rather than demanding clamps or fines.',
      'Included pillar code so the guard verified the bay in minutes.',
    ],
    resolutionProcess: [
      'Cross-referenced basement CCTV/entry register window to identify host unit.',
      'Called host flat calmly to request immediate relocation.',
      'Escorted visitor to marked guest parking bay G-4.',
      'Noted faded bay label to maintenance for future repainting.',
    ],
    finalOutcome:
      'Bay A-12 was cleared cleanly in 35 minutes with zero neighbor friction, and the guest safely used a designated visitor bay.',
  },
  'ex-loose-handrail-ramp': {
    severitySummary:
      'Urgent severity: an unstable railing on the primary accessible lobby ramp poses an immediate fall risk to seniors and visitors.',
    timeline: [
      {
        time: 'Day 1 · 9:15 AM',
        stage: 'Hazard Discovered',
        detail: 'Resident feels the lower bracket of the Gate 1 lobby ramp handrail wobble under hand pressure.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 9:18 AM',
        stage: 'Immediate Alert',
        detail: 'Resident alerts lobby security immediately and files an urgent maintenance ticket with photos.',
        status: 'reported',
      },
      {
        time: 'Day 1 · 9:30 AM',
        stage: 'Zone Marked Safe',
        detail: 'Security places caution cones and temporary signage warning residents not to lean on the rail.',
        status: 'in_progress',
      },
      {
        time: 'Day 1 · 1:15 PM',
        stage: 'Anchor Replaced',
        detail: 'Maintenance technician removes corroded bolt, drills fresh anchor sleeve, and torques steel bracket tight.',
        status: 'action',
      },
      {
        time: 'Day 1 · 2:00 PM',
        stage: 'Load-Tested & Reopened',
        detail: 'Supervisor load-tests the entire handrail span; cones removed and ticket closed.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Resident', responsibility: 'Led with safety risk and flagged the exact landmark within minutes.' },
      { role: 'Lobby Security', responsibility: 'Secured ramp promptly with caution cones to prevent falls.' },
      { role: 'Maintenance Technician', responsibility: 'Replaced corroded masonry anchor and verified rigid stability.' },
      { role: 'Facility Supervisor', responsibility: 'Signed off on final safety load test.' },
    ],
    evidenceUsed: [
      'Wide landmark photo showing the Gate 1 main lobby ramp.',
      'Close-up photo of the loose masonry anchor bracket.',
      'First-line safety notice explaining daily senior usage.',
    ],
    communicationApproach: [
      'Placed "Urgent safety hazard" right in the subject line for immediate triage.',
      'Suggested temporary caution signage while awaiting hardware.',
      'Stayed concise and factual so staff acted inside 15 minutes.',
    ],
    resolutionProcess: [
      'Cordoned off the lower railing side immediately with high-visibility cones.',
      'Inspected adjacent railing posts to ensure no hidden corrosion remained.',
      'Installed heavy-duty stainless anchor bolts and sealed baseplate against moisture.',
      'Tested railing rigidity under firm lateral weight before removing cones.',
    ],
    finalOutcome:
      'The hazard was secured in 15 minutes and permanently repaired within 5 hours, keeping Gate 1’s accessible ramp safe for everyone.',
  },
  'ex-stack-water-pressure': {
    severitySummary:
      'High severity: systemic peak-hour outage affecting four vertically aligned flats repeatedly after temporary ticket closures.',
    timeline: [
      {
        time: 'Days 1–5',
        stage: 'Isolated Tickets Closed',
        detail: 'Units 203, 303, 403, and 503 log separate low-pressure tickets (#412, #419, #427) closed after pump resets.',
        status: 'reported',
      },
      {
        time: 'Day 7 · 9:00 AM',
        stage: 'Consolidated Summary Sent',
        detail: 'One resident compiles consented unit list, peak window (7:00–8:30 AM), and prior IDs into one escalation.',
        status: 'reported',
      },
      {
        time: 'Day 8 · 11:00 AM',
        stage: 'Root-Cause Audit Approved',
        detail: 'Committee & estate manager schedule a pressure-reducing valve (PRV) and booster-pump inspection.',
        status: 'in_progress',
      },
      {
        time: 'Day 11 · 3:00 PM',
        stage: 'Valve & Switch Recalibrated',
        detail: 'Vendor replaces sticking PRV diaphragm and recalibrates morning booster cut-in threshold.',
        status: 'action',
      },
      {
        time: 'Day 14 · 8:30 AM',
        stage: 'Sustained Fix Confirmed',
        detail: 'All four units report steady shower pressure across three consecutive peak mornings.',
        status: 'resolved',
      },
    ],
    involvedParties: [
      { role: 'Stack 3 Residents (4 Units)', responsibility: 'Shared accurate peak-hour logs and consented to one unified escalation.' },
      { role: 'Estate Manager', responsibility: 'Connected duplicate history and authorized vendor valve audit.' },
      { role: 'Association Committee', responsibility: 'Reviewed preventive repair cost and tracked follow-up date.' },
      { role: 'Plumbing Vendor', responsibility: 'Serviced Stack 3 PRV and tuned booster-pump pressure switch.' },
    ],
    evidenceUsed: [
      'Chronological log referencing prior ticket IDs (#412, #419, #427).',
      'Consented list of four affected apartments (Units 203–503).',
      'Repeated peak-time pattern (7:00 AM–8:30 AM daily).',
    ],
    communicationApproach: [
      'Consolidated scattered complaints into one calm, executive-friendly summary.',
      'Proposed a fair follow-up deadline (next Friday) instead of open-ended demands.',
      'Focused on discovering root cause rather than blaming staff for past resets.',
    ],
    resolutionProcess: [
      'Measured static and peak dynamic water pressure across the Stack 3 riser.',
      'Identified sluggish pressure-reducing valve diaphragm starving upper floors during high draw.',
      'Replaced diaphragm kit and recalibrated booster-pump cut-in setpoint.',
      'Verified steady pressure readings for 72 hours before formal closure.',
    ],
    finalOutcome:
      'Replacing the sticking PRV permanently eliminated morning pressure drops across all four flats, demonstrating the power of well-documented multi-unit escalation.',
  },
};
