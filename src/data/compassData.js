/**
 * CENTRALIZED HELP COMPASS DATA FILE
 * ---------------------------------------------------------------------------
 * All problem categories, suggested first contacts, verification flags,
 * process steps, fallback guidance, and glossary terms live in this file.
 *
 * IMPORTANT PROJECT RULE:
 * Do not add unverified official university phone numbers, emails, staff names,
 * or specific building/block numbers as verified facts. Update placeholder
 * entries here only after verifying with the relevant university office.
 */

export const PROJECT_META = {
  name: 'Help Compass',
  tagline: 'Who Do I Ask?',
  course: 'INT335 – Design Thinking',
  institution: 'Lovely Professional University (LPU)',
  theme: 'Helping first-year students during their first 15 days in college',
  prototypeNotice:
    'Help Compass is a student-created guidance prototype. Please verify important contact information with the relevant university office.',
  footerLines: [
    'Help Compass – Who Do I Ask?',
    'Created as an INT335 Design Thinking student project at Lovely Professional University.',
    'An independent student-created prototype. Not an official university service.',
  ],
  verificationBadgeLabel: 'Information needs verification',
};

export const FALLBACK_SUPPORT = {
  heading: "Can't find your problem?",
  description:
    'Some issues may not be covered in this guide. Please contact the relevant university help desk or office for assistance.',
  contactPlaceholder:
    'Help Desk / relevant university office – verify the correct location and contact details.',
  needsVerification: true,
  tips: [
    'Keep your student ID or registration number ready.',
    'Write down the problem in 2–3 short sentences before asking.',
    'Ask the help desk which official portal or office handles your type of query.',
  ],
};

export const CATEGORIES = [
  {
    id: 'academic',
    name: 'Academic Issues',
    shortName: 'Academic',
    description: 'Course doubts, timetable confusion, attendance queries, and faculty guidance.',
    iconName: 'BookOpen',
    colorClasses: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'hostel',
    name: 'Hostel and Accommodation',
    shortName: 'Hostel',
    description: 'Room concerns, hostel facilities, maintenance requests, and stay guidance.',
    iconName: 'Building2',
    colorClasses: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'campus',
    name: 'Campus and Facilities',
    shortName: 'Campus',
    description: 'Finding buildings, locating classrooms, and using campus facilities.',
    iconName: 'MapPin',
    colorClasses: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'systems',
    name: 'College Systems and Portals',
    shortName: 'College Systems',
    description: 'UMS or LPU Touch help, login guidance, and formal request steps.',
    iconName: 'Laptop',
    colorClasses: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  },
  {
    id: 'admin',
    name: 'Administrative Issues',
    shortName: 'Administrative',
    description: 'General admin support, document queries, and fee-related questions.',
    iconName: 'FileText',
    colorClasses: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  {
    id: 'other',
    name: 'Other Problems',
    shortName: 'Other',
    description: 'Not sure where your problem fits? Start with general first-year help.',
    iconName: 'HelpCircle',
    colorClasses: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

export const DIRECTORY_TOPICS = [
  // Academic Issues
  {
    id: 'academic-course-doubts',
    categoryId: 'academic',
    title: 'Subject or course-related doubts',
    shortSummary: 'Unsure about syllabus topics, course structure, or what a subject covers.',
    suggestedFirstContact:
      'Relevant subject faculty or academic advisor office – verify the current contact details.',
    officePlaceholder:
      'Concerned academic department / faculty consultation hours – verify location and timing.',
    needsVerification: true,
    whatToExplain: [
      'Your course code or subject name and current section.',
      'The specific topic, assignment, or syllabus point you need clarity on.',
      'Whether you missed an introductory class due to late joining.',
    ],
    whatToKeepReady: [
      'Your student registration number and section.',
      'Your timetable or course list from the official student portal.',
      'Notes or screenshots of the syllabus point you are asking about.',
    ],
    suggestedNextStep:
      'Speak briefly with your subject faculty after class or during office hours. If the concern is about course registration, ask your academic advisor office whether a formal request is needed.',
    keywords: ['subject', 'course', 'syllabus', 'doubts', 'class', 'study', 'curriculum'],
  },
  {
    id: 'academic-timetable',
    categoryId: 'academic',
    title: 'Timetable confusion',
    shortSummary: 'Clashing classes, missing slots, or difficulty reading your weekly schedule.',
    suggestedFirstContact:
      'Academic coordinator or relevant department office – verify the current contact details.',
    officePlaceholder:
      'Respective academic department help desk – verify the exact room and contact details.',
    needsVerification: true,
    whatToExplain: [
      'Which day and time slot appears blank, duplicated, or overlapping.',
      'Whether your section was recently changed or newly allotted.',
      'What your current portal timetable shows right now.',
    ],
    whatToKeepReady: [
      'A screenshot or printout of your timetable.',
      'Your registration number and allotted section.',
      'Any recent section-change notice or message you received.',
    ],
    suggestedNextStep:
      'Check the official student portal first for any overnight update. If the clash remains, visit your department office or ask if you should raise a formal request.',
    keywords: ['timetable', 'schedule', 'clash', 'slot', 'section', 'class timing'],
  },
  {
    id: 'academic-attendance',
    categoryId: 'academic',
    title: 'Attendance-related questions',
    shortSummary: 'Attendance not marked, late-joining concern, or understanding attendance rules.',
    suggestedFirstContact:
      'Subject faculty (for a specific class) or relevant academic department office – verify the current contact details.',
    officePlaceholder:
      'Relevant subject teacher or department office – verify official office hours.',
    needsVerification: true,
    whatToExplain: [
      'The exact date, time, and subject where attendance appears incorrect or missing.',
      'Whether you joined the course late or were present during the lecture.',
      'Any supporting reason if you are asking about an attendance policy rule.',
    ],
    whatToKeepReady: [
      'Date and slot details of the class.',
      'Screenshot of the attendance screen from your official portal.',
      'Any official permission or joining proof, if applicable.',
    ],
    suggestedNextStep:
      'Ask the concerned faculty member promptly (preferably the same day or next class). For general attendance rules or system mismatches, check with the department office or submit a formal request if advised.',
    keywords: ['attendance', 'absent', 'present', 'percentage', 'lecture', 'marked'],
  },
  {
    id: 'academic-faculty-guidance',
    categoryId: 'academic',
    title: 'Faculty-related guidance',
    shortSummary: 'Not knowing who teaches your subject, how to meet faculty, or whom to consult.',
    suggestedFirstContact:
      'Relevant academic department office or academic advisor – verify the current contact details.',
    officePlaceholder:
      'Respective school or department front desk – verify exact location and contact details.',
    needsVerification: true,
    whatToExplain: [
      'Your program name, semester, and section.',
      'The subject or topic you need faculty guidance for.',
      'What you have already checked on your timetable or portal.',
    ],
    whatToKeepReady: [
      'Your student ID card or registration number.',
      'Your current timetable view showing the subject code.',
    ],
    suggestedNextStep:
      'Confirm the faculty member name and consultation hours from your department notice or office, then reach out politely during their available slot.',
    keywords: ['faculty', 'teacher', 'professor', 'mentor', 'advisor', 'meet'],
  },

  // Hostel and Accommodation
  {
    id: 'hostel-room-problems',
    categoryId: 'hostel',
    title: 'Room-related problems',
    shortSummary: 'Issues with room allotment, keys, furniture, or roommate coordination.',
    suggestedFirstContact:
      'Relevant hostel office or warden desk – verify the current contact details.',
    officePlaceholder:
      'Assigned hostel reception / warden office – verify exact counter and hours.',
    needsVerification: true,
    whatToExplain: [
      'Your hostel name/number and room number.',
      'The exact issue (for example, key problem, bed/desk issue, or allotment confusion).',
      'When the problem started and whether it affects daily stay.',
    ],
    whatToKeepReady: [
      'Your hostel allotment slip or portal confirmation.',
      'Your student ID card or registration number.',
      'Clear photos of any damaged or missing room item, if relevant.',
    ],
    suggestedNextStep:
      'Report the issue at your hostel office right away and ask if you also need to log a formal request on the official portal. Save any complaint or reference number.',
    keywords: ['room', 'hostel', 'key', 'bed', 'allotment', 'warden', 'accommodation'],
  },
  {
    id: 'hostel-facilities',
    categoryId: 'hostel',
    title: 'Hostel facilities',
    shortSummary: 'Questions about mess, laundry, drinking water, Wi-Fi, or common room facilities.',
    suggestedFirstContact:
      'Relevant hostel office or residential help desk – verify the current contact details.',
    officePlaceholder:
      'Concerned hostel office / residential services desk – verify location and timing.',
    needsVerification: true,
    whatToExplain: [
      'Which hostel facility your question is about (mess, water, Wi-Fi, laundry, or common area).',
      'Your hostel and floor/wing details.',
      'Whether it is a general question about timings or an active service problem.',
    ],
    whatToKeepReady: [
      'Your student registration number and hostel room number.',
      'Any hostel rules handout or orientation note you received.',
    ],
    suggestedNextStep:
      'Ask at the hostel desk for current timings and rules. If a facility is not working, ask whether to submit a formal request and record the reference number.',
    keywords: ['mess', 'wifi', 'laundry', 'water', 'facilities', 'hostel', 'timings'],
  },
  {
    id: 'hostel-maintenance',
    categoryId: 'hostel',
    title: 'Maintenance requests',
    shortSummary: 'Electrical, plumbing, fan, light, AC, or repair issues in your hostel room.',
    suggestedFirstContact:
      'Relevant hostel office / maintenance desk – verify the current contact details.',
    officePlaceholder:
      'Hostel maintenance register or official request portal – verify exact process with hostel staff.',
    needsVerification: true,
    whatToExplain: [
      'Exact room number and what needs repair (light, fan, tap, socket, lock, etc.).',
      'Whether there is any urgent safety issue like water leakage or sparking.',
      'Preferred time window when someone is available in the room, if needed.',
    ],
    whatToKeepReady: [
      'Your room number and registration number.',
      'A clear photo of the issue (if safe to take).',
      'Previous reference number, if you already reported it once.',
    ],
    suggestedNextStep:
      'Submit a maintenance request through the official channel or hostel office as guided, save your reference number in My Request, and follow up if it stays unresolved.',
    keywords: ['maintenance', 'repair', 'electrician', 'plumber', 'fan', 'light', 'leak', 'ac'],
  },
  {
    id: 'hostel-general-guidance',
    categoryId: 'hostel',
    title: 'General accommodation guidance',
    shortSummary: 'Leave passes, hostel timings, visitor rules, or moving-in questions.',
    suggestedFirstContact:
      'Relevant hostel office or residential guidance desk – verify the current contact details.',
    officePlaceholder:
      'Assigned hostel office – verify exact desk and contact details.',
    needsVerification: true,
    whatToExplain: [
      'Whether you are asking about entry/exit rules, leave permission, or general stay guidelines.',
      'The dates involved (if you are planning travel or parent visit).',
    ],
    whatToKeepReady: [
      'Your student ID card and hostel details.',
      'Any guardian/parent contact confirmation if asking about leave or visitors.',
    ],
    suggestedNextStep:
      'Verify the current hostel policy directly with the hostel office before making travel plans, and submit any required leave request on the official portal ahead of time.',
    keywords: ['leave', 'gate pass', 'curfew', 'visitor', 'rules', 'hostel', 'stay'],
  },

  // Campus and Facilities
  {
    id: 'campus-buildings',
    categoryId: 'campus',
    title: 'Finding buildings',
    shortSummary: 'Trouble locating academic buildings, libraries, labs, or student service offices.',
    suggestedFirstContact:
      'Campus help desk or nearest information/security desk – verify the current contact details.',
    officePlaceholder:
      'Main campus help desk or nearest campus reception point – verify location on arrival.',
    needsVerification: true,
    whatToExplain: [
      'The building name, school name, or office name written on your schedule or slip.',
      'Where you are currently standing so someone can give clear landmark directions.',
    ],
    whatToKeepReady: [
      'Your timetable or appointment message showing the exact building name/number.',
      'A map view on your phone or official campus guide, if available.',
    ],
    suggestedNextStep:
      'Check the building code on your timetable first, then ask a campus help desk or uniformed security staff for directions to the nearest landmark.',
    keywords: ['building', 'location', 'map', 'directions', 'find', 'lost', 'campus'],
  },
  {
    id: 'campus-classrooms',
    categoryId: 'campus',
    title: 'Classroom locations',
    shortSummary: 'How to read room codes and reach the right floor or lab before class starts.',
    suggestedFirstContact:
      'Department reception or campus help desk – verify the current contact details.',
    officePlaceholder:
      'Relevant building reception or department floor desk – verify exact location.',
    needsVerification: true,
    whatToExplain: [
      'The full room code shown on your timetable.',
      'Whether it is a lecture room, tutorial room, or lab.',
    ],
    whatToKeepReady: [
      'Your timetable showing the building, floor, and room code.',
      'Your student ID card.',
    ],
    suggestedNextStep:
      'Reach the building 10–15 minutes early during your first two weeks and ask at the ground-floor reception or notice board to confirm the floor and wing.',
    keywords: ['classroom', 'room number', 'lab', 'lecture hall', 'floor', 'timetable'],
  },
  {
    id: 'campus-facilities',
    categoryId: 'campus',
    title: 'Campus facilities',
    shortSummary: 'Questions about library access, computer labs, sports, health center, or ATMs.',
    suggestedFirstContact:
      'Student help desk or the specific facility reception – verify the current contact details.',
    officePlaceholder:
      'Central student help desk / concerned facility counter – verify current timings and rules.',
    needsVerification: true,
    whatToExplain: [
      'Which campus facility you want to use (library, medical, sports, printing, transport, etc.).',
      'Whether you need membership/activation or only operating hours.',
    ],
    whatToKeepReady: [
      'Your student ID card (or temporary admission slip if ID card is pending).',
    ],
    suggestedNextStep:
      'Ask the facility front desk about first-year activation steps and timings so you do not make an extra trip without required documents.',
    keywords: ['library', 'medical', 'sports', 'atm', 'food', 'transport', 'facility'],
  },
  {
    id: 'campus-general-guidance',
    categoryId: 'campus',
    title: 'General campus guidance',
    shortSummary: 'First-week orientation doubts about campus transport, ID cards, or daily routines.',
    suggestedFirstContact:
      'University student help desk or orientation support desk – verify the current contact details.',
    officePlaceholder:
      'Central student assistance / orientation desk – verify current location and hours.',
    needsVerification: true,
    whatToExplain: [
      'That you are a first-year student looking for general campus guidance.',
      'The specific daily routine or service you are confused about.',
    ],
    whatToKeepReady: [
      'Your admission or registration number.',
      'Any orientation schedule or welcome kit notes.',
    ],
    suggestedNextStep:
      'Note down the confirmed desk location for your first 15 days and check official student notices regularly for orientation updates.',
    keywords: ['orientation', 'first year', 'fresher', 'campus', 'id card', 'routine'],
  },

  // College Systems and Portals
  {
    id: 'systems-ums-lputouch',
    categoryId: 'systems',
    title: 'UMS or LPU Touch confusion',
    shortSummary: 'Not sure which portal or app to use for timetables, attendance, or notices.',
    suggestedFirstContact:
      'University IT / student systems help desk – verify the current contact details.',
    officePlaceholder:
      'Student portal support desk or orientation IT desk – verify location and hours.',
    needsVerification: true,
    whatToExplain: [
      'Which portal or app you are trying to use (UMS or LPU Touch).',
      'What information you are looking for (timetable, attendance, announcements, or requests).',
    ],
    whatToKeepReady: [
      'Your registration number.',
      'Screenshot of the page or menu where you got stuck (without sharing your password).',
    ],
    suggestedNextStep:
      'Never share your password with anyone. Ask the IT/student help desk to show you which official section holds that feature, and check Plain Words for portal terms.',
    keywords: ['ums', 'lpu touch', 'portal', 'app', 'website', 'interface', 'navigation'],
  },
  {
    id: 'systems-login-guidance',
    categoryId: 'systems',
    title: 'Login-related guidance',
    shortSummary: 'Trouble signing in, password reset questions, or account activation issues.',
    suggestedFirstContact:
      'IT support desk or student portal help office – verify the current contact details.',
    officePlaceholder:
      'Official IT / student support counter – verify location and contact details.',
    needsVerification: true,
    whatToExplain: [
      'The exact error message shown on the login screen.',
      'Whether this is your very first sign-in or a sudden password/OTP issue.',
    ],
    whatToKeepReady: [
      'Your registration number and registered email/phone number.',
      'Your student ID card or admission letter for identity verification.',
      'A screenshot of the error message (never include your password).',
    ],
    suggestedNextStep:
      'Use only the official portal password-reset option or visit the verified IT support desk in person with your ID proof.',
    keywords: ['login', 'password', 'otp', 'sign in', 'locked', 'account', 'reset'],
  },
  {
    id: 'systems-understanding-portals',
    categoryId: 'systems',
    title: 'Understanding college portals',
    shortSummary: 'Learning where notices, exam info, fee receipts, and requests appear.',
    suggestedFirstContact:
      'Academic advisor or student systems help desk – verify the current contact details.',
    officePlaceholder:
      'Student facilitation / orientation help desk – verify current office details.',
    needsVerification: true,
    whatToExplain: [
      'Which task you are trying to complete online.',
      'Whether you are accessing from a mobile phone or laptop.',
    ],
    whatToKeepReady: [
      'Your registration number and access to the official portal on your phone.',
    ],
    suggestedNextStep:
      'Review the Plain Words glossary in Help Compass for common portal terms, then bookmark only the official university portal links verified during orientation.',
    keywords: ['portal', 'notices', 'dashboard', 'student portal', 'online', 'how to use'],
  },
  {
    id: 'systems-formal-request',
    categoryId: 'systems',
    title: 'Help with formal request processes',
    shortSummary: 'How to submit an official online request (such as via RMS) without mistakes.',
    suggestedFirstContact:
      'Student help desk or concerned department office – verify the current contact details.',
    officePlaceholder:
      'Relevant student support / department desk – verify current location and hours.',
    needsVerification: true,
    whatToExplain: [
      'What issue you want to raise formally.',
      'Which category seems closest and where you feel unsure.',
    ],
    whatToKeepReady: [
      'A clear description of the issue and exact dates.',
      'Supporting screenshots or documents if upload is needed.',
    ],
    suggestedNextStep:
      'Read our "What Happens Next" screen for step-by-step preparation, submit only through the official university channel, and save the reference number in My Request.',
    keywords: ['rms', 'formal request', 'ticket', 'complaint', 'submit request', 'category'],
  },

  // Administrative Issues
  {
    id: 'admin-general',
    categoryId: 'admin',
    title: 'General administrative guidance',
    shortSummary: 'Questions about ID cards, bonafide requests, registration steps, or office procedures.',
    suggestedFirstContact:
      'Relevant administrative help desk or student services office – verify the current contact details.',
    officePlaceholder:
      'Central student administrative help desk – verify exact counter and working hours.',
    needsVerification: true,
    whatToExplain: [
      'The exact administrative task or certificate you need.',
      'Whether you were asked to submit an online request first or visit in person.',
    ],
    whatToKeepReady: [
      'Your student ID card or admission confirmation.',
      'Copies of any forms or notices connected to your query.',
    ],
    suggestedNextStep:
      'Ask the administrative help desk which department handles your request and whether you need a formal request reference number before visiting.',
    keywords: ['administrative', 'office', 'id card', 'bonafide', 'procedure', 'form'],
  },
  {
    id: 'admin-documents',
    categoryId: 'admin',
    title: 'Document-related queries',
    shortSummary: 'Document verification, pending certificates, migration, or submission deadlines.',
    suggestedFirstContact:
      'Admissions or student records / administrative office – verify the current contact details.',
    officePlaceholder:
      'Student records / admissions verification desk – verify exact counter and timing.',
    needsVerification: true,
    whatToExplain: [
      'Which document is pending, incorrect, or needs verification.',
      'Any deadline or message you received about the document.',
    ],
    whatToKeepReady: [
      'Original and photocopies of the relevant documents.',
      'Your admission receipt and registration number.',
      'Screenshot of any document status message on your portal.',
    ],
    suggestedNextStep:
      'Confirm the required document format and submission mode with the verified office, keep a receipt or acknowledgement, and log a follow-up reminder in My Request.',
    keywords: ['document', 'certificate', 'verification', 'marksheet', 'migration', 'records'],
  },
  {
    id: 'admin-fees',
    categoryId: 'admin',
    title: 'Fee-related queries',
    shortSummary: 'Payment confirmation, fee receipts, pending dues, or scholarship/installment queries.',
    suggestedFirstContact:
      'Accounts / fee help desk or relevant administrative office – verify the current contact details.',
    officePlaceholder:
      'Accounts / student fee counter – verify exact office location and timings.',
    needsVerification: true,
    whatToExplain: [
      'What fee type the query is about (tuition, hostel, exam, or other).',
      'Date and mode of payment, and whether a receipt was generated.',
    ],
    whatToKeepReady: [
      'Payment transaction reference / bank receipt (keep sensitive card/PIN details private).',
      'Your student registration number.',
      'Screenshot of the fee section on your official portal.',
    ],
    suggestedNextStep:
      'Do not make duplicate payments before confirming with the verified accounts office. Save your transaction proof and track any formal request in My Request.',
    keywords: ['fee', 'payment', 'receipt', 'dues', 'accounts', 'scholarship', 'refund'],
  },

  // Other Problems
  {
    id: 'other-general-fallback',
    categoryId: 'other',
    title: 'Unlisted or general first-year problems',
    shortSummary: 'When your issue does not clearly match Academic, Hostel, Campus, Systems, or Admin.',
    suggestedFirstContact:
      'Help Desk / relevant university office – verify the correct location and contact details.',
    officePlaceholder:
      'Central student help desk or first-year support desk – verify current location and hours.',
    needsVerification: true,
    whatToExplain: [
      'A short summary of what happened and when it started.',
      'What you have already tried so far.',
    ],
    whatToKeepReady: [
      'Your student ID card or admission/registration number.',
      'Any screenshots, receipts, or messages connected to the problem.',
    ],
    suggestedNextStep:
      'Visit or contact the general student help desk to be routed to the right office, and note down the office name and next follow-up date in My Request.',
    keywords: ['other', 'not listed', 'help desk', 'general', 'confused', 'unknown'],
  },
];

export const PROCESS_STEPS = [
  {
    stepNumber: 1,
    title: 'Identify your problem',
    description:
      'Put your concern into one clear sentence (for example, "My timetable shows two classes at the same time").',
  },
  {
    stepNumber: 2,
    title: 'Find the appropriate contact',
    description:
      'Use "Who Can Help" to check which office or person usually handles that kind of issue first.',
  },
  {
    stepNumber: 3,
    title: 'Explain your issue clearly',
    description:
      'Share your registration number, exact dates, and relevant screenshots or documents calmly and briefly.',
  },
  {
    stepNumber: 4,
    title: 'Submit a formal request if required',
    description:
      'If the office asks for a formal record, submit your request through the official university channel.',
  },
  {
    stepNumber: 5,
    title: 'Save your request reference number',
    description:
      'Write down or save your reference number and submission date in My Request so you never lose track.',
  },
  {
    stepNumber: 6,
    title: 'Follow up with the relevant office if needed',
    description:
      'If you do not see an update after a reasonable wait, follow up politely using your saved reference number.',
  },
];

export const RAISE_REQUEST_STEPS = [
  'Open the relevant official university channel.',
  'Sign in using the required credentials.',
  'Select the relevant request category.',
  'Describe the problem clearly.',
  'Submit the request.',
  'Save the reference number.',
];

export const WHILE_YOU_WAIT_TIPS = [
  'Keep your reference number safe.',
  'Note the submission date.',
  'Check the official channel for updates.',
  'Contact the relevant office if follow-up is required.',
  'Keep relevant documents or screenshots ready.',
];

export const PROCESS_DISCLAIMER =
  'Processing times depend on the relevant university department. Help Compass does not provide verified resolution-time estimates or live request status.';

export const REQUEST_CATEGORIES = [
  'Academic Issues',
  'Hostel and Accommodation',
  'Campus and Facilities',
  'College Systems and Portals',
  'Administrative Issues',
  'Other Problems',
];

export const REQUEST_STATUSES = [
  'Not Submitted',
  'Submitted',
  'Waiting for Response',
  'Follow-up Needed',
  'Resolved',
];

export const GLOSSARY_TERMS = [
  {
    id: 'rms',
    term: 'RMS',
    meaning:
      'The university’s official online request system where students submit formal issues, queries, or service requests and receive a reference number.',
    example:
      'If your hostel office asks you to log a repair online, you submit a formal request in the official request system and keep the reference number.',
    needsVerification: true,
    relatedRoute: '/what-happens-next',
  },
  {
    id: 'ums',
    term: 'UMS',
    meaning:
      'The University Management System portal used by students to check academic details such as timetables, attendance, notices, and official records.',
    example:
      'Check your UMS portal before class to see your updated room code or attendance record.',
    needsVerification: true,
    relatedRoute: '/who-can-help/systems-ums-lputouch',
  },
  {
    id: 'lpu-touch',
    term: 'LPU Touch',
    meaning:
      'The mobile-friendly student app/portal commonly used to view daily updates like schedules, attendance, and campus notices on your phone.',
    example:
      'Many freshers check LPU Touch in the morning to see which classroom their first lecture is in.',
    needsVerification: true,
    relatedRoute: '/who-can-help/systems-ums-lputouch',
  },
  {
    id: 'attendance',
    term: 'Attendance',
    meaning:
      'The official record of how many scheduled classes you attended out of the total classes held in each subject.',
    example:
      'If you attended a lecture but your portal still shows absent, ask your subject faculty promptly to check.',
    needsVerification: false,
    relatedRoute: '/who-can-help/academic-attendance',
  },
  {
    id: 'academic-advisor',
    term: 'Academic Advisor',
    meaning:
      'A faculty member or advisor assigned to help students understand courses, academic rules, and where to take academic concerns.',
    example:
      'If you are confused about your course plan or academic procedures, ask your department office who your academic advisor is.',
    needsVerification: false,
    relatedRoute: '/who-can-help/academic-faculty-guidance',
  },
  {
    id: 'department',
    term: 'Department',
    meaning:
      'A specific academic or administrative unit in the university that handles a particular subject area (like Computer Science) or student service (like Accounts or Hostel).',
    example:
      'A syllabus question goes to your academic department, while a fee receipt question goes to the accounts/fee office.',
    needsVerification: false,
    relatedRoute: '/who-can-help',
  },
  {
    id: 'request-reference-number',
    term: 'Request Reference Number',
    meaning:
      'A unique ID number generated when you submit a formal request. Offices use it to find your exact case quickly.',
    example:
      'Save your request reference number in My Request so you can quote it during a follow-up.',
    needsVerification: false,
    relatedRoute: '/my-request',
  },
  {
    id: 'follow-up',
    term: 'Follow-up',
    meaning:
      'Contacting the relevant person or office again to ask about the progress of your request.',
    example:
      'If you submitted a request and have not received an update, you may contact the relevant office with your reference number.',
    needsVerification: false,
    relatedRoute: '/my-request',
  },
  {
    id: 'hostel-maintenance',
    term: 'Hostel Maintenance',
    meaning:
      'Repair and upkeep support for hostel rooms and common areas, such as electrical, plumbing, furniture, or cooling issues.',
    example:
      'If your room fan stops working, report it for hostel maintenance through the hostel office or official request channel.',
    needsVerification: false,
    relatedRoute: '/who-can-help/hostel-maintenance',
  },
  {
    id: 'faculty',
    term: 'Faculty',
    meaning:
      'The teaching staff (professors, lecturers, and instructors) who teach your courses and guide you on academic work.',
    example:
      'If you do not understand an assignment instruction, speak to the concerned faculty member after class or during office hours.',
    needsVerification: false,
    relatedRoute: '/who-can-help/academic-faculty-guidance',
  },
  {
    id: 'timetable',
    term: 'Timetable',
    meaning:
      'Your weekly schedule showing the days, timings, subject codes, and classroom locations for your classes.',
    example:
      'Always check your timetable for room numbers before leaving your hostel during your first 15 days.',
    needsVerification: false,
    relatedRoute: '/who-can-help/academic-timetable',
  },
  {
    id: 'semester',
    term: 'Semester',
    meaning:
      'One half of an academic year (usually a few months of classes followed by exams) during which you study a set of courses.',
    example:
      'As a first-year student, your first 15 days are the start of your very first semester.',
    needsVerification: false,
    relatedRoute: '/who-can-help/academic-course-doubts',
  },
];
