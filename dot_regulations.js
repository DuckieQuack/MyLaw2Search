window.STATUTE_TREE = window.STATUTE_TREE || [];

function ecfrUrl(title, section) {
  return ['https:', '', 'www.ecfr.gov', 'current', 'title-' + title, 'section-' + section].join('/');
}

window.STATUTE_TREE.push(
  {
    id: 'dot-49cfr-brakes',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 393, Subpart C (§§ 393.40–393.55)',
    title: 'Commercial Motor Vehicle Brakes, Air Brake Systems & ABS Rules',
    keywords: 'brakes air brake slack adjuster abs antilock parking brake service brake drum rotor leak pushrod 393.40 393.42 393.45 393.47 393.55 dot fmcsa',
    summary: 'Federal DOT/FMCSA requirements for service brakes, parking brakes, air brake tubing/hoses, lining thickness, and antilock brake systems (ABS).',
    substatutes: [
      { sec: '49 CFR § 393.40', name: 'Required Brake Systems', desc: 'Every commercial motor vehicle must have operative service, parking, and emergency brake systems adequate to control movement and stop/hold the vehicle.', url: ecfrUrl('49', '393.40') },
      { sec: '49 CFR § 393.42', name: 'Brakes Required on All Wheels', desc: 'Requires operative brakes on all wheels of commercial motor vehicles, subject to specific exemptions for certain converter dollies and light trailers.', url: ecfrUrl('49', '393.42') },
      { sec: '49 CFR § 393.45', name: 'Brake Tubing and Hoses; Hose Assemblies & End Fittings', desc: 'Standards for air/vacuum brake tubing, chafing protection, audible air leaks, and secure gladhand/hose connections.', url: ecfrUrl('49', '393.45') },
      { sec: '49 CFR § 393.47', name: 'Brake Actuators, Slack Adjusters, Linings/Pads & Drums/Rotors', desc: 'Minimum brake lining/pad thickness, pushrod stroke limits, and automatic slack adjuster adjustment standards.', url: ecfrUrl('49', '393.47') },
      { sec: '49 CFR § 393.55', name: 'Antilock Brake Systems (ABS) & Malfunction Lamps', desc: 'Mandatory ABS on air-braked trucks, tractors, and trailers, including required exterior trailer ABS malfunction warning lamps.', url: ecfrUrl('49', '393.55') }
    ]
  },
  {
    id: 'dot-49cfr-hos',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 395 (§§ 395.1–395.8)',
    title: 'Hours of Service (HOS), 11-Hour Driving Limit & ELD Rules',
    keywords: 'hours of service hos eld electronic logging device logbook 11 hour 14 hour 30 minute break 60 70 hour sleeper berth adverse driving 395.1 395.3 395.8 dot fmcsa',
    summary: 'Federal driving time limits, 14-hour on-duty window, 30-minute rest break requirement, sleeper berth splits, and Electronic Logging Device (ELD) mandates.',
    substatutes: [
      { sec: '49 CFR § 395.1', name: 'Scope of Rules & Short-Haul / Adverse Driving Exceptions', desc: 'Defines 150 air-mile short-haul CDL/non-CDL exemptions, 2-hour adverse driving condition extensions, and sleeper berth split rules.', url: ecfrUrl('49', '395.1') },
      { sec: '49 CFR § 395.3', name: 'Maximum Driving Time for Property-Carrying Vehicles', desc: '11-hour driving limit after 10 consecutive hours off duty, 14-hour on-duty window, 30-minute break after 8 cumulative driving hours, and 60/70-hour limits.', url: ecfrUrl('49', '395.3') },
      { sec: '49 CFR § 395.8', name: 'Driver’s Record of Duty Status (ELD / Paper Logbook)', desc: 'Requires drivers to record duty status via an FMCSA-registered ELD (or paper RODS where exempt) and retain prior 7 days of logs.', url: ecfrUrl('49', '395.8') }
    ]
  },
  {
    id: 'dot-49cfr-inspections',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 396 (§§ 396.3–396.17)',
    title: 'Vehicle Inspection, Repair, Maintenance & Annual DOT Inspection',
    keywords: 'inspection dvir pre trip post trip annual dot inspection out of service roadside maintenance repair 396.3 396.9 396.11 396.13 396.17 dot fmcsa',
    summary: 'Systematic maintenance rules, roadside out-of-service criteria, Driver Vehicle Inspection Reports (DVIR), pre-trip checks, and annual DOT inspections.',
    substatutes: [
      { sec: '49 CFR § 396.3', name: 'Inspection, Repair, and Maintenance', desc: 'Requires motor carriers to systematically inspect, repair, and maintain all CMVs and pushout windows/emergency exits.', url: ecfrUrl('49', '396.3') },
      { sec: '49 CFR § 396.9', name: 'Inspection of Motor Vehicles in Operation (Roadside / Out-of-Service)', desc: 'Authorizes FMCSA/DOT inspectors to examine CMVs in transit and place unsafe vehicles Out-of-Service until repairs are completed.', url: ecfrUrl('49', '396.9') },
      { sec: '49 CFR § 396.11', name: 'Driver Vehicle Inspection Report(s) (DVIR)', desc: 'Requires drivers to prepare a written post-trip inspection report at the completion of each day’s work whenever a defect is found.', url: ecfrUrl('49', '396.11') },
      { sec: '49 CFR § 396.13', name: 'Driver Inspection Before Driving (Pre-Trip)', desc: 'Before operating a CMV, the driver must be satisfied the vehicle is in safe operating condition and review the last DVIR.', url: ecfrUrl('49', '396.13') },
      { sec: '49 CFR § 396.17', name: 'Periodic (Annual) DOT Inspection', desc: 'Commercial vehicles must pass a documented periodic inspection at least once every 12 months with proof carried on the vehicle.', url: ecfrUrl('49', '396.17') }
    ]
  },
  {
    id: 'dot-49cfr-cdl',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 383 (§§ 383.23–383.93)',
    title: 'Commercial Driver’s License (CDL) Standards, Classes & Endorsements',
    keywords: 'cdl commercial drivers license class a class b class c endorsement hazmat tanker doubles triples passenger disqualification 383.23 383.51 383.91 383.93 dot fmcsa',
    summary: 'Federal CDL licensing requirements, vehicle weight classes (26,001+ lbs), endorsements (H, N, P, S, T, X), and major disqualifying offenses.',
    substatutes: [
      { sec: '49 CFR § 383.23', name: 'Commercial Driver’s License Requirement', desc: 'Prohibits operating a CMV without a valid CDL and proper endorsements issued by the driver’s state of domicile.', url: ecfrUrl('49', '383.23') },
      { sec: '49 CFR § 383.51', name: 'Disqualification of Drivers (Major & Serious Traffic Offenses)', desc: 'Mandatory CDL suspension periods for DUI/DWI, BAC 0.04%+, leaving the scene, felony use of a CMV, excessive speeding, and texting while driving.', url: ecfrUrl('49', '383.51') },
      { sec: '49 CFR § 383.91', name: 'Commercial Motor Vehicle Groups (Class A, B, and C)', desc: 'Defines Class A (combination 26,001+ lbs towing >10,000 lbs), Class B (single 26,001+ lbs), and Class C (16+ passengers or placarded hazmat).', url: ecfrUrl('49', '383.91') },
      { sec: '49 CFR § 383.93', name: 'Endorsements (T, P, N, H, X, S)', desc: 'Requires specialized knowledge/skills testing for Double/Triple Trailers (T), Passenger (P), Tank Vehicle (N), Hazmat (H), Tank/Hazmat (X), and School Bus (S).', url: ecfrUrl('49', '383.93') }
    ]
  },
  {
    id: 'dot-49cfr-drugs-alcohol',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 382 & Part 392 (§§ 382.201–382.305, 392.5)',
    title: 'DOT Drug & Alcohol Testing, Clearinghouse & 0.04% BAC Rules',
    keywords: 'drug test alcohol bac 0.04 clearinghouse random testing post accident refusal controlled substance 382.201 382.211 382.305 392.4 392.5 dot fmcsa',
    summary: 'Federal prohibitions on alcohol (0.04% BAC limit, 4-hour pre-duty ban) and controlled substances, random testing, and FMCSA Drug & Alcohol Clearinghouse rules.',
    substatutes: [
      { sec: '49 CFR § 382.201', name: 'Alcohol Concentration (0.04% BAC Prohibition)', desc: 'Prohibits any CDL driver from reporting for or remaining on duty with an alcohol concentration of 0.04 or greater.', url: ecfrUrl('49', '382.201') },
      { sec: '49 CFR § 382.211', name: 'Refusal to Submit to a Required Alcohol or Controlled Substances Test', desc: 'Treats refusing a DOT pre-employment, random, post-accident, or reasonable-suspicion test as a positive test violation.', url: ecfrUrl('49', '382.211') },
      { sec: '49 CFR § 382.305', name: 'Random Drug and Alcohol Testing', desc: 'Requires motor carriers to conduct unannounced random drug and alcohol testing of CDL drivers throughout the calendar year.', url: ecfrUrl('49', '382.305') },
      { sec: '49 CFR § 392.5', name: 'Alcohol Prohibition (4-Hour Rule & Possession in Cab)', desc: 'Prohibits consuming or being under the influence of alcohol within 4 hours before going on duty or possessing unmanifested alcohol in the cab.', url: ecfrUrl('49', '392.5') }
    ]
  },
  {
    id: 'dot-49cfr-cargo-securement',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 393, Subpart I (§§ 393.100–393.110)',
    title: 'Cargo Securement, Tiedowns & Working Load Limit (WLL) Rules',
    keywords: 'cargo securement tiedown strap chain binder working load limit wll flatbed load shift tarp 393.100 393.102 393.106 393.110 dot fmcsa',
    summary: 'Federal cargo securement standards requiring tiedowns to prevent shifting, leaking, or falling, plus minimum tiedown counts by cargo length and weight.',
    substatutes: [
      { sec: '49 CFR § 393.100', name: 'General Rules for Protection Against Shifting and Falling Cargo', desc: 'Cargo must be contained, immobilized, or secured so it cannot leak, spill, blow, or fall from a CMV or shift enough to affect stability.', url: ecfrUrl('49', '393.100') },
      { sec: '49 CFR § 393.102', name: 'Performance Criteria & Minimum Working Load Limit (WLL)', desc: 'Aggregate working load limit of tiedowns must be at least 50% of the weight of the cargo being secured.', url: ecfrUrl('49', '393.102') },
      { sec: '49 CFR § 393.110', name: 'Minimum Number of Tiedowns by Article Length & Weight', desc: 'Requires 1 tiedown for articles ≤5 ft (and ≤1,100 lbs), 2 tiedowns for >5 ft up to 10 ft, plus 1 additional tiedown per extra 10 ft.', url: ecfrUrl('49', '393.110') }
    ]
  },
  {
    id: 'dot-49cfr-lighting-tires-safety',
    category: 'dot',
    jurisdiction: 'Federal Motor Carrier Safety Regulations (DOT / FMCSA)',
    code: '49 CFR Part 392 & Part 393 (§§ 392.80, 392.82, 393.11, 393.75, 393.95)',
    title: 'CMV Tires, Lighting, Reflectors, Emergency Equipment & Distracted Driving',
    keywords: 'tire tread depth steer tire lighting lamps reflectors conspicuity tape fire extinguisher triangles texting cell phone handheld 392.80 392.82 393.11 393.75 393.95 dot fmcsa',
    summary: 'Steer/drive tire tread depth minimums (4/32" and 2/32"), required lamps/conspicuity tape, fire extinguishers/triangles, and federal CMV cell phone/texting bans.',
    substatutes: [
      { sec: '49 CFR § 393.75', name: 'Tires (Tread Depth, Flat Tires & Exposed Cords)', desc: 'Requires at least 4/32-inch tread depth on front steering axle tires and 2/32-inch on all other CMV tires; prohibits exposed ply/cord.', url: ecfrUrl('49', '393.75') },
      { sec: '49 CFR § 393.11', name: 'Lamps, Reflective Devices & Conspicuity Tape', desc: 'Requires working headlights, tail lights, brake/turn lamps, clearance/marker lights, and DOT-C2 retroreflective conspicuity sheeting.', url: ecfrUrl('49', '393.11') },
      { sec: '49 CFR § 393.95', name: 'Emergency Equipment on All Power Units', desc: 'Requires a properly rated/charged fire extinguisher, spare fuses, and 3 bidirectional emergency reflective triangles.', url: ecfrUrl('49', '393.95') },
      { sec: '49 CFR § 392.82', name: 'Prohibition Against Texting & Handheld Mobile Telephone Use', desc: 'Strictly prohibits CMV drivers from texting or holding a mobile phone to make a call while driving (one-button hands-free only).', url: ecfrUrl('49', '392.82') }
    ]
  },
  {
    id: 'dot-49cfr-hazmat',
    category: 'dot',
    jurisdiction: 'DOT Pipeline and Hazardous Materials Safety Administration (PHMSA)',
    code: '49 CFR Parts 172 & 177 (§§ 172.200, 172.504, 177.817)',
    title: 'Hazardous Materials (Hazmat) Shipping Papers, Placards & Highway Carriage',
    keywords: 'hazmat hazardous materials placard shipping papers manifest lithium battery flammable corrosive 172.200 172.504 177.817 dot phmsa',
    summary: 'Federal hazmat transportation rules for shipping papers within driver reach, hazard class placarding, and highway loading/segregation.',
    substatutes: [
      { sec: '49 CFR § 177.817', name: 'Hazmat Shipping Papers & Driver Accessibility', desc: 'Requires accurate hazmat shipping papers with emergency response numbers kept within immediate reach of the belted driver or in the door pouch.', url: ecfrUrl('49', '177.817') },
      { sec: '49 CFR § 172.504', name: 'General Placarding Requirements (Table 1 & Table 2)', desc: 'Specifies when vehicles transporting hazardous materials must display diamond hazard placards on all four sides.', url: ecfrUrl('49', '172.504') }
    ]
  }
);
