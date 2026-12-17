export type EventCategory = "college" | "school";

export type ClubAssignment = {
  club: string;
  convenors: string[];
  focusLabel?: string;
};

export type HorizonEvent = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  category: EventCategory;
  badge?: string;
  description: string;
  format: string;
  schedule: string;
  themes?: string[];
  rounds?: string[];
  judging?: string;
  leadClubNote?: string;
  clubAssignments?: ClubAssignment[];
  registrationTag?: string;
  registrationHref?: string;
  posterImage: string;
  posterAlt: string;
};

export type ClubMappingRow = {
  serial: number;
  eventName: string;
  focus: string;
  primaryHostClub: string;
  facultyConvenors: string[];
  mappingRationale: string;
};

export type ScheduleItem = {
  time: string;
  activity: string;
  isSchoolHighlight?: boolean;
};

export type ScheduleDay = {
  dayLabel: string;
  dateLabel: string;
  items: ScheduleItem[];
};

export const festivalOverview = {
  institution: "Dr. B. C. Roy Engineering College, Durgapur, West Bengal",
  title: "HORIZON 2K27",
  subtitle: "Event Directory & Club Mapping",
  tagline: "IMAGINE • INNOVATE • BUILD • COMPETE",
  dates: "25–26 February 2027",
  hours: "9:00 AM – 4:00 PM",
  description:
    "HORIZON 2K27 is a two-day technical and innovation festival bringing together undergraduate engineering students, young innovators, and visiting school learners (Classes VIII–XII) for a celebration of technology, creativity, problem-solving, and entrepreneurship. The festival features 14 college-level competitions and 3 dedicated school-level competitions (17 total), mapped across all 17 Allied Chapters and Clubs of the institute.",
  stats: [
    { label: "College-Level Events", value: "14" },
    { label: "School-Level Events", value: "3" },
    { label: "Total Competitions", value: "17" },
    { label: "Duration", value: "2 Days" },
  ],
  collegeSectionIntro:
    "Fourteen competitions designed for undergraduate engineering and college students, fostering technical excellence, hands-on prototyping, teamwork, and entrepreneurial thinking. Detailed rules, submission formats, and judging rubrics will be announced by the respective event coordinators.",
  schoolSectionTitle: "HORIZON JUNIOR 27",
  schoolSectionIntro:
    "Three dedicated competitions running as a separate school-student segment on Day 2 (26 February 2027), preferably for visiting students from Classes VIII–XII.",
  awards: {
    college:
      "Awards will be presented to winners, First Runner-up, and Second Runner-up in each competition, subject to final rules and sponsorship. Participation certificates will be issued to eligible participants.",
    school:
      "School competitions (HORIZON JUNIOR 27) will feature dedicated awards for Best Poster, Best Model, School Quiz Champion, First Runner-up, and Second Runner-up, along with participation certificates for eligible participants.",
    logistics:
      "Separate event coordinators, judging panels, and venues will be assigned for each event. The college will arrange technical support, student volunteers, drinking water, and first-aid facilities. Visiting school groups will have a dedicated help desk and display space for posters and working models.",
    note: "Event rules, eligibility, registration deadlines, software/game titles, submission formats and prize details will be confirmed by the organizing committee.",
  },
};

export const collegeEvents: HorizonEvent[] = [
  {
    id: "code-sprint",
    number: 1,
    title: "CODE SPRINT",
    subtitle: "Competitive Programming Challenge",
    category: "college",
    description:
      "Solve algorithmic and programming problems within a fixed time. Evaluation considers correctness, efficiency, problem-solving approach, and completion time.",
    format: "Individual / Team as announced; languages as specified",
    schedule: "Day 1 (25 Feb) • 1:30–3:00 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "Coding Club (Signal & Syntax)",
        convenors: ["Dr. Kingsuk Majumdar (EE)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "CODE SPRINT event poster",
  },
  {
    id: "tech-trivia",
    number: 2,
    title: "TECH TRIVIA",
    subtitle: "Engineering & Technology Quiz",
    category: "college",
    description:
      "A multi-round quiz covering engineering fundamentals, emerging technologies, computer science, general science, and current technological developments.",
    format: "Teams of max 3 students; Prelims, Visual, Rapid-Fire & Buzzer rounds",
    schedule: "Day 1 (25 Feb) • 10:45 AM–12:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "Debate Club (Razorsharp)",
        convenors: ["Dr. Taniya Chakraborty (BSH)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "TECH TRIVIA event poster",
  },
  {
    id: "lenscraft",
    number: 3,
    title: "LENSCRAFT",
    subtitle: "Photography & Short-Visual Storytelling",
    category: "college",
    description:
      "Capture technology, campus life, innovation, or sustainability through an original photograph or short visual story. All entries must be the participant's own work.",
    format: "Individual; Digital submission (theme & specs to be announced)",
    schedule: "Day 2 (26 Feb) • 9:30 AM–12:00 PM",
    clubAssignments: [
      {
        club: "Social Media Club",
        convenors: ["Dr. Surjadeep Dutta (FMS)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "LENSCRAFT event poster",
  },
  {
    id: "battle-arena",
    number: 4,
    title: "BATTLE ARENA",
    subtitle: "Esports & Strategy Gaming",
    category: "college",
    description:
      "A structured gaming competition focused on strategic thinking, coordination, sportsmanship, and fair play. Selected game titles and match rules will be announced in advance.",
    format: "Individual / Team depending on game; Knockout or group-stage format",
    schedule:
      "Day 1 (25 Feb) • 2:30–3:30 PM (Qualifiers) | Day 2 (26 Feb) • 11:30 AM–1:00 PM (Finals)",
    clubAssignments: [
      {
        club: "Computer Society of India (CSI) Chapter",
        convenors: ["Sri Nasim Anjum Hoque (CSD)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "BATTLE ARENA event poster",
  },
  {
    id: "paper-pulse",
    number: 5,
    title: "PAPER PULSE",
    subtitle: "Technical Paper Presentation",
    category: "college",
    description:
      "Present an original technical paper or review on an emerging engineering topic, research idea, or practical technological solution.",
    format:
      "Individual / Teams of max 3 students; Abstract screening, oral presentation & Q&A",
    schedule: "Day 2 (26 Feb) • 11:00 AM–12:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "IETE Student Chapter",
        convenors: ["Smt. Moutusi Mondal (ECE)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "PAPER PULSE event poster",
  },
  {
    id: "tech-startup-forge",
    number: 6,
    title: "TECH-STARTUP FORGE",
    subtitle: "Business Model & Startup Pitch",
    category: "college",
    description:
      "Pitch a technology-driven innovative startup concept explaining the problem statement, proposed solution, target users, feasibility, revenue/business model, and potential impact.",
    format: "Teams of max 3 students; Pitch presentation followed by jury interaction",
    schedule: "Day 2 (26 Feb) • 11:00 AM–12:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "Finance Club",
        convenors: ["Dr. Bijoy Gupta (FMS)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "TECH-STARTUP FORGE event poster",
  },
  {
    id: "app-forge",
    number: 7,
    title: "APP FORGE",
    subtitle: "App & Software Development",
    category: "college",
    description:
      "Design and demonstrate a functional application or software prototype addressing a real-world need. Judging focuses on usability, functionality, originality, and technical execution.",
    format: "Application & software prototype demonstration",
    leadClubNote: "Google Developers Students Club",
    schedule: "Day 1 (25 Feb) • 1:00–2:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "Google Developers Students Club (GDSC)",
        convenors: [
          "Sri Saindhab Chattaraj (CSE)",
          "Smt. Devlina Karmakar (CSE-AIML)",
        ],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "APP FORGE event poster",
  },
  {
    id: "cyber-shield",
    number: 8,
    title: "CYBER SHIELD",
    subtitle: "Cybersecurity CTF",
    category: "college",
    description:
      "A controlled, educational cybersecurity challenge involving safe problem-solving tasks such as digital forensics, cryptography, web security concepts, and security awareness.",
    format: "Individual / Teams as announced; Supervised CTF-style challenge",
    schedule: "Day 1 (25 Feb) • 10:45 AM–12:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "Cyberdrome / Cyber-Physical System Club",
        convenors: [
          "Dr. Anup Kumar Das (ECE)",
          "Dr. Tribeni Prasad Banerjee (ECE)",
        ],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "CYBER SHIELD event poster",
  },
  {
    id: "logic-maze",
    number: 9,
    title: "LOGIC MAZE",
    subtitle: "Tech Treasure Hunt",
    category: "college",
    description:
      "Crack a sequence of clues, puzzles, and technology-based challenges using logic, collaboration, and core engineering knowledge.",
    format: "Teams of max 3 students; timed multi-stage campus challenge",
    schedule: "Day 2 (26 Feb) • 9:30–11:00 AM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "ACM Student Chapter",
        convenors: ["Dr. Chandan Bandyopadhyay (CSE-DS)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "LOGIC MAZE event poster",
  },
  {
    id: "robo-rumble",
    number: 10,
    title: "ROBO RUMBLE",
    subtitle: "Robotics Challenge",
    category: "college",
    description:
      "Design, build, or configure a robot to complete a defined task or arena challenge. Evaluation considers design, control, reliability, performance, and innovation.",
    format: "Teams of max 3 students; Demonstration & arena challenge rounds",
    schedule: "Day 1 (25 Feb) • 1:00–2:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "Robotics & IoT Club",
        convenors: ["Dr. Abhijit Banerjee (ECE)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "ROBO RUMBLE event poster",
  },
  {
    id: "circuitx",
    number: 11,
    title: "CIRCUITX",
    subtitle: "Electronics & Circuit Design",
    category: "college",
    description:
      "Create, analyses, or troubleshoot an electronic circuit for a specified engineering application. Evaluation focuses on design logic, working performance, accuracy, and technical explanation.",
    format:
      "Teams of max 3 students; Circuit design, implementation/simulation & troubleshooting",
    schedule: "Day 1 (25 Feb) • 10:45 AM–12:30 PM (Parallel Sessions)",
    clubAssignments: [
      {
        club: "RF Design Club",
        convenors: ["Dr. Tapas Mondal (ECE)"],
      },
    ],
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "CIRCUITX event poster",
  },
  {
    id: "skysplash",
    number: 12,
    title: "SKYSPLASH",
    subtitle: "Water Rocket Challenge",
    category: "college",
    description:
      "A hands-on engineering competition in which teams design, build, test, and launch water-powered bottle rockets propelled by compressed air. Teams compete in two rounds: maximum distance and precision targeting.",
    format: "Teams of max 3 students; Demonstration & outdoor launch challenge rounds",
    schedule: "Day 2 (26 Feb) • 9:30–11:00 AM (Parallel Sessions)",
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "SKYSPLASH event poster",
  },
  {
    id: "ghost-protocol",
    number: 13,
    title: "GHOST PROTOCOL",
    subtitle: "Whole-Campus Hunt",
    category: "college",
    description:
      'A rogue insider ("Ghost") has planted a logic bomb on the college network and gone undercover on campus. Squads of max 5 students have 30 minutes to divide into three specialized strike units, trace digital footprints, crack physical hardware locks, extract intel from undercover operatives, and disarm the core before total data wipeout.',
    format: "Squads of max 5 students; 30-minute multi-unit campus hunt",
    schedule: "Day 2 (26 Feb) • 10:00 AM–3:00 PM (FULL DAY)",
    registrationTag: "Events 1–13 • Rs. 250 (Any 3)",
    registrationHref: "/register#registration-track-a",
    posterImage: "",
    posterAlt: "Ghost Protocol event poster",
  },
  {
    id: "idea2impact-innovate-india",
    number: 14,
    title: "IDEA2IMPACT - INNOVATE INDIA",
    subtitle:
      "Social Impact Innovation Challenge — Project Idea & Prototype Showcase",
    category: "college",
    badge: "Special Event",
    description:
      "Design, Demo and Deliver! Present an innovative engineering project idea backed by a working prototype, simulation, or proof-of-concept model demonstrating practical feasibility and real-world impact.",
    format: "Teams of max 5 students; live prototype demonstration & jury review",
    schedule:
      "Day 1 (25 Feb) • 1:30–3:00 PM (Innovate India) | Day 2 (26 Feb) • 11:30 AM–1:00 PM (IDEA2IMPACT)",
    clubAssignments: [
      {
        focusLabel: "Innovate India (Social Impact Innovation)",
        club: "Institute of Engineers (IEI) Chapter",
        convenors: ["Dr. Soumyadip Das (Civil)"],
      },
      {
        focusLabel: "IDEA2IMPACT (Project Idea & Prototype)",
        club: "IEEE Student Chapter",
        convenors: ["Dr. Tribeni Prasad Banerjee (ECE)"],
      },
    ],
    registrationTag: "Event 14 • Free (Abstract Submission)",
    registrationHref: "/register#registration-track-b",
    posterImage: "",
    posterAlt: "IDEA2IMPACT - INNOVATE INDIA event poster",
  },
];

export const schoolEvents: HorizonEvent[] = [
  {
    id: "poster-presentation",
    number: 15,
    title: "POSTER PRESENTATION",
    subtitle: "Think, Design & Inspire",
    category: "school",
    badge: "Classes VIII–XII",
    description:
      "Express scientific and technological ideas creatively through visual storytelling and clear explanation on contemporary themes.",
    themes: [
      "Artificial Intelligence in Daily Life",
      "Digital India and Smart Technology",
      "Climate Change and Green Energy",
      "Future of Robotics",
      "Science for Sustainable Development",
    ],
    judging:
      "Creativity, scientific accuracy, visual presentation, originality, and explanation.",
    format: "Individual or Teams of 2 students",
    schedule: "Day 2 (26 Feb) • 9:30 AM–2:30 PM (School Events Full Day)",
    posterImage: "",
    posterAlt: "POSTER PRESENTATION school event poster",
  },
  {
    id: "model-presentation",
    number: 16,
    title: "MODEL PRESENTATION",
    subtitle: "Young Innovators Expo",
    category: "school",
    badge: "Classes VIII–XII",
    description:
      "Build and demonstrate working science or technology models addressing real-world challenges across energy, smart living, automation, water, and agriculture.",
    themes: [
      "Working science models",
      "Renewable energy",
      "Smart city and smart village",
      "Robotics and automation",
      "Water conservation",
      "Innovative agricultural technology",
    ],
    judging:
      "Innovation, working principle, practical application, demonstration, and explanation.",
    format: "Teams of max 5 students",
    schedule: "Day 2 (26 Feb) • 9:30 AM–2:30 PM (School Events Full Day)",
    posterImage: "",
    posterAlt: "MODEL PRESENTATION school event poster",
  },
  {
    id: "school-science-tech-quiz",
    number: 17,
    title: "SCHOOL SCIENCE & TECHNOLOGY QUIZ",
    subtitle: "Quiz Wizards",
    category: "school",
    badge: "Classes VIII–XII",
    description:
      "Test scientific knowledge, mathematical logic, visual recognition, and quick thinking across exciting multi-stage quiz rounds.",
    rounds: [
      "General Science MCQ",
      "Mathematics and Logical Reasoning",
      "Science & Technology Visual Round",
      "Rapid-Fire",
      "Buzzer Round",
    ],
    judging: "Accuracy, speed, knowledge, and teamwork.",
    format: "Teams of 2–3 students",
    schedule: "Day 2 (26 Feb) • 10:30 AM–12:00 PM (within School Events)",
    posterImage: "",
    posterAlt: "SCHOOL SCIENCE & TECHNOLOGY QUIZ event poster",
  },
];

export const clubMappings: ClubMappingRow[] = [
  {
    serial: 1,
    eventName: "CODE SPRINT",
    focus: "Competitive Programming",
    primaryHostClub: "Coding Club (Signal & Syntax)",
    facultyConvenors: ["Dr. Kingsuk Majumdar (EE)"],
    mappingRationale:
      "Core algorithmic coding & competitive programming domain.",
  },
  {
    serial: 2,
    eventName: "TECH TRIVIA",
    focus: "Engg. & Tech Quiz",
    primaryHostClub: "Debate Club (Razorsharp)",
    facultyConvenors: ["Dr. Taniya Chakraborty (BSH)"],
    mappingRationale:
      "Quizzing, stage moderation & buzzer rounds; CSI supports tech Qs.",
  },
  {
    serial: 3,
    eventName: "LENSCRAFT",
    focus: "Photography & Visual Story",
    primaryHostClub: "Social Media Club",
    facultyConvenors: ["Dr. Surjadeep Dutta (FMS)"],
    mappingRationale:
      "Digital media, photography curation & visual storytelling.",
  },
  {
    serial: 4,
    eventName: "BATTLE ARENA",
    focus: "Esports & Strategy Gaming",
    primaryHostClub: "Computer Society of India (CSI) Chapter",
    facultyConvenors: ["Sri Nasim Anjum Hoque (CSD)"],
    mappingRationale:
      "Gaming infrastructure, bracket management & live coverage.",
  },
  {
    serial: 5,
    eventName: "PAPER PULSE",
    focus: "Technical Paper Presentation",
    primaryHostClub: "IETE Student Chapter",
    facultyConvenors: ["Smt. Moutusi Mondal (ECE)"],
    mappingRationale:
      "Technical society suited for abstract screening & oral paper review.",
  },
  {
    serial: 6,
    eventName: "TECH-STARTUP FORGE",
    focus: "Business Model & Pitch",
    primaryHostClub: "Finance Club",
    facultyConvenors: ["Dr. Bijoy Gupta (FMS)"],
    mappingRationale:
      "Startup feasibility, financial modeling & investor-style pitching.",
  },
  {
    serial: 7,
    eventName: "APP FORGE",
    focus: "App & Software Dev.",
    primaryHostClub: "Google Developers Students Club (GDSC)",
    facultyConvenors: [
      "Sri Saindhab Chattaraj (CSE)",
      "Smt. Devlina Karmakar (CSE-AIML)",
    ],
    mappingRationale:
      "Application prototyping & software engineering; Dezinova aids UI/UX.",
  },
  {
    serial: 8,
    eventName: "CYBER SHIELD",
    focus: "Cybersecurity CTF",
    primaryHostClub: "Cyberdrome / Cyber-Physical System Club",
    facultyConvenors: [
      "Dr. Anup Kumar Das (ECE)",
      "Dr. Tribeni Prasad Banerjee (ECE)",
    ],
    mappingRationale:
      "Direct domain fit for CTF, cryptography, forensics & web security.",
  },
  {
    serial: 9,
    eventName: "LOGIC MAZE",
    focus: "Tech Treasure Hunt",
    primaryHostClub: "ACM Student Chapter",
    facultyConvenors: ["Dr. Chandan Bandyopadhyay (CSE-DS)"],
    mappingRationale:
      "Logical puzzles, tech clues & multi-stage campus coordination.",
  },
  {
    serial: 10,
    eventName: "INNOVATE INDIA",
    focus: "Social Impact Innovation",
    primaryHostClub: "Institute of Engineers (IEI) Chapter",
    facultyConvenors: ["Dr. Soumyadip Das (Civil)"],
    mappingRationale:
      "Sustainability, smart infrastructure, health & community solutions.",
  },
  {
    serial: 11,
    eventName: "ROBO RUMBLE",
    focus: "Robotics Challenge",
    primaryHostClub: "Robotics & IoT Club",
    facultyConvenors: ["Dr. Abhijit Banerjee (ECE)"],
    mappingRationale:
      "Exact match for robot fabrication, control & arena challenges.",
  },
  {
    serial: 12,
    eventName: "CIRCUITX",
    focus: "Electronics & Circuit Design",
    primaryHostClub: "RF Design Club",
    facultyConvenors: ["Dr. Tapas Mondal (ECE)"],
    mappingRationale:
      "Hardware design, signal/circuit analysis & troubleshooting.",
  },
  {
    serial: 13,
    eventName: "IDEA2IMPACT",
    focus: "Project Idea & Prototype",
    primaryHostClub: "IEEE Student Chapter",
    facultyConvenors: ["Dr. Tribeni Prasad Banerjee (ECE)"],
    mappingRationale:
      "Flagship interdisciplinary prototype showcase & impact demo.",
  },
];

export const scheduleDays: ScheduleDay[] = [
  {
    dayLabel: "DAY 1",
    dateLabel: "25 FEBRUARY 2027 (THURSDAY)",
    items: [
      { time: "9:00–9:30 AM", activity: "Registration and guest reception" },
      { time: "9:30–10:30 AM", activity: "Inauguration ceremony" },
      {
        time: "10:30–10:45 AM",
        activity: "Festival launch and group photograph",
      },
      {
        time: "10:45 AM–12:30 PM",
        activity: "Tech Trivia and CircuitX (parallel sessions)",
      },
      {
        time: "10:45 AM–12:30 PM",
        activity: "Cyber Shield (parallel sessions)",
      },
      { time: "12:30–1:00 PM", activity: "Refreshments" },
      {
        time: "1:00–2:30 PM",
        activity: "Robo Rumble, App Forge (parallel sessions)",
      },
      {
        time: "1:30–3:00 PM",
        activity: "Innovate India, Code Sprint (parallel sessions)",
      },
      {
        time: "2:30–3:30 PM",
        activity: "Battle Arena qualifying rounds and event demonstrations",
      },
      { time: "3:30–4:00 PM", activity: "Day 1 results and announcements" },
    ],
  },
  {
    dayLabel: "DAY 2",
    dateLabel: "26 FEBRUARY 2027 (FRIDAY)",
    items: [
      {
        time: "9:00–9:30 AM",
        activity: "Registration and reporting",
        isSchoolHighlight: true,
      },
      {
        time: "9:30 AM–2:30 PM",
        activity: "SCHOOL EVENTS (FULL DAY)",
        isSchoolHighlight: true,
      },
      {
        time: "9:30–11:00 AM",
        activity: "Logic Maze, SKYSPLASH (parallel sessions)",
      },
      { time: "9:30 AM–12:00 PM", activity: "LensCraft" },
      { time: "10:00 AM–3:00 PM", activity: "Ghost Protocol (FULL DAY)" },
      {
        time: "10:30–12:00 AM",
        activity: "School Science & Technology Quiz",
        isSchoolHighlight: true,
      },
      {
        time: "11:00 AM–12:30 PM",
        activity: "Paper Pulse and Startup Forge (parallel sessions)",
      },
      {
        time: "11:30 AM–1:00 PM",
        activity: "Battle Arena finals, IDEA2IMPACT (parallel sessions)",
      },
      {
        time: "1:00–1:30 PM",
        activity: "Lunch / refreshments",
        isSchoolHighlight: true,
      },
      {
        time: "1:30–2:30 PM",
        activity: "Remaining event finals and jury evaluation",
      },
      { time: "2:30–3:00 PM", activity: "Final results compilation" },
      {
        time: "3:00–3:45 PM",
        activity: "Prize distribution and award ceremony",
        isSchoolHighlight: true,
      },
      {
        time: "3:45–4:00 PM",
        activity: "Vote of thanks and closing ceremony",
        isSchoolHighlight: true,
      },
    ],
  },
];

export const registrationInfo = {
  openTo: "B.Tech and Diploma Engineering students, 1st year to final year",
  prizes: "Attractive prize for the 1st, 2nd and 3rd positions",
  deadline: "25.01.2027, 5:00 PM IST",
  contact: {
    name: "Prof. Sudipta Kumar Biswas",
    phone: "7044631749",
    email: "sudiptakumar.biswas@bcrec.ac.in",
  },
  trackA: {
    title: "Events 1 to 13",
    subtitle: "Choose Any 3 Events for Rs. 250",
    feeSummary: "Rs. 250 in total for any 3 events",
    instruction:
      "Students may choose any 3 events from Events 1 to 13. Pay Rs. 250 in total for your 3 events using the bank details or QR code below, then fill in the registration form.",
    formUrl: "https://forms.gle/M5LNFCjZbzf7iqXm8",
    bankDetails: {
      accountName: "Dr. B. C. Roy Engineering College, Durgapur",
      accountNumber: "213010100111263",
      bank: "Axis Bank Ltd, Durgapur [WB] branch",
      ifsc: "UTIB0000213",
      qrImage: "/images/bcrec-qr-axis-bank.jpg",
      qrReferenceLabel: "BCREC QR SCAN AXIS BANK",
    },
    eligibleEvents: [
      "1. CODE SPRINT — Competitive programming",
      "2. TECH TRIVIA — Engineering and technology quiz",
      "3. LENSCRAFT — Photography and visual storytelling",
      "4. BATTLE ARENA — Esports and strategy gaming",
      "5. PAPER PULSE — Technical paper presentation",
      "6. TECH-STARTUP FORGE — Business model and startup pitch",
      "7. APP FORGE — App and software development",
      "8. CYBER SHIELD — Cybersecurity CTF",
      "9. LOGIC MAZE — Tech treasure hunt",
      "10. ROBO RUMBLE — Robotics challenge",
      "11. CIRCUITX — Electronics and circuit design",
      "12. SKYSPLASH — Water rocket challenge",
      "13. GHOST PROTOCOL — Whole-campus hunt",
    ],
  },
  trackB: {
    title: "Event 14: IDEA2IMPACT — INNOVATE INDIA",
    subtitle: "Free for Everyone • Abstract Screening & Registration",
    feeSummary: "Free for everyone",
    formUrl: "https://forms.gle/zzoWjXMzR4jHdxhG7",
    abstractWordLimit: "No more than 500 words",
    abstractSections: [
      "1. Introduction: the problem and why it matters",
      "2. Literature review: key existing work and the gap you address",
      "3. Workflow: the method, tools and technologies used",
      "4. Results: the main outcomes of the project",
      "5. Conclusion: very brief, in one or two sentences",
    ],
    step1Rules: [
      "If the project was done in a group, only the team leader should fill in this form on behalf of the whole team.",
      "If the project was done individually, please fill in the form yourself.",
      "Put all 5 points above in a single Word file (.doc or .docx), with the project title at the top.",
      "Name the file as Your Name_Project Title (for a group, use the team leader's name).",
      "Upload the file through the form. You will need to sign in to a Google account to upload it.",
      "Submit only through the form link within the stipulated date and time. As the word limit is short, focus on what is new in your work and what your results show.",
    ],
    step2Rules: [
      "All abstracts will go through a screening round, and not all projects will be selected.",
      "If your project is selected, the second Google Form, containing the registration link for the event, will be sent to the email address given in the first form.",
      "For group projects, the team leader should share this second form with the team, and every team member, including the team leader, must fill it in.",
      "Filling in the first form does not confirm participation in the event. Registration is complete only after the second form is submitted.",
    ],
  },
};
