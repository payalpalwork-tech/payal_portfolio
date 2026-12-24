// All site copy lives here — edit this file to update the portfolio.
// Each entry in `works` automatically gets its own page at /work/<slug>.

export const profile = {
  name: "Payal Pal",
  pronouns: "she/her",
  role: "Electrical Engineer",
  location: "London, UK",
  email: "payalpal.work@gmail.com",
  // TODO: replace with your real LinkedIn profile URL
  linkedin: "https://www.linkedin.com/",
  cv: "/Payal_Pal_CV.pdf",
  status: "Right to work in the UK",
  titles: ["Electrical Engineer", "Junior Research Fellow", "Graduate Engineer Trainee"],
  intro:
    "Electrical Engineering MSc graduate specialising in embedded systems, motor control, renewable energy and engineering simulation.",
  statement:
    "From offshore EPC platforms for Saudi Aramco and ADNOC to ISRO-funded motor-drive research and rooftop solar. I care about the quiet details that make a system safe to energise: checked quantities, clean schematics and records a client can sign off with confidence.",
};

export type Section = { heading: string; items: string[] };

export type Work = {
  slug: string;
  title: string;
  client: string;
  org: string;
  role: string;
  category: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  sections: Section[];
  tools: string[];
  art: "platform" | "grid" | "motor" | "solar" | "pcb" | "field";
  /** Optional photos: put files in /public/work/<slug>/ and list them here. */
  images?: { src: string; caption: string }[];
};

export const works: Work[] = [
  {
    slug: "saudi-aramco-crpo27",
    title: "Offshore Wellhead Platforms",
    client: "Saudi Aramco · CRPO-27",
    org: "Larsen & Toubro Hydrocarbon Engineering",
    role: "Graduate Engineer Trainee, Project Management Team (International Operations)",
    category: "Site delivery & commissioning",
    period: "Aug 2018 – Apr 2020",
    location: "Mumbai & Hazira, India",
    summary:
      "Delivery of three wellhead platforms (ARBI 24/27, HSBH 64/67 and HSBH 80/83), their pipelines to brownfield tie-in platforms and umbilicals across the Arabiyah and Hasbah fields. I worked on electrical, instrumentation and telecom (EIT) packages from the engineering phase through yard execution to pre-commissioning and handover.",
    highlights: [
      "Pre-commissioning and SAT for UPS, switchrack, lighting, helideck and nav-aid systems",
      "MTOs checked against drawings and vendor documents before construction",
      "Introduced a cable consumption tracker across all three platforms",
    ],
    sections: [
      {
        heading: "Engineering phase",
        items: [
          "Reviewed material take-offs against engineering drawings and vendor documents, and sorted out the discrepancies",
          "Prepared the system demarcation for electrical, instrumentation and telecom equipment, later used during pre-commissioning",
          "Prepared the electrical lighting cable schedule used by the yard team to install fixtures and junction boxes",
          "Prepared non-material requirements (NMR) for all EIT packages and obtained client clearance",
        ],
      },
      {
        heading: "Yard execution",
        items: [
          "Carried out electrical and telecom work at the yard to approved drawings: single-line, schematic, wiring, functional block, electrical and telecom layouts",
          "Started a 'cable consumption trend' initiative to track cable use for each platform so the yard never ran short",
          "Monitored the EALPS software used at the yard to regulate cable usage",
          "Prepared platform progress charts and weight and dimension data for electrical packages on all three platforms",
          "Prepared preservation checklists for EIT packages to protect equipment quality",
          "Followed up regularly with buyers, core engineering and the QA team",
        ],
      },
      {
        heading: "Quality & procurement",
        items: [
          "Prepared standard operating procedures (SOPs)",
          "Tracked non-conformance material reports (NCMRs) through to closure",
          "Tracked purchase requisitions with buyers and the procurement team",
          "Verified packmaps",
        ],
      },
      {
        heading: "Pre-commissioning & handover",
        items: [
          "Prepared pre-commissioning procedures before activities began",
          "Assisted pre-commissioning of UPS, switchrack, circle and helideck lighting, lighting, navigational aids and the fog horn system to Saudi Aramco standards",
          "Assisted internal testing, SAT and pre-commissioning tests witnessed by Saudi Aramco's project management team (SAPMT) and inspection division (SAPID), and their sign-off",
          "Cleared inward material inspection report (IMIR) checklists for EIT packages on every platform",
          "Prepared the electrical package dossier and helped prepare job cards for electrical equipment",
          "Resolved red-line mark-up queries and helped complete as-built documents for electrical and telecom packages",
        ],
      },
    ],
    tools: ["Single-line diagrams", "Schematics & wiring diagrams", "P&ID & loop diagrams", "EALPS", "MTO", "SAT", "IMIR"],
    art: "platform",
  },
  {
    slug: "adnoc-umm-shaif",
    title: "Umm Shaif LTDP-1",
    client: "ADNOC · Umm Shaif USLTDP-1",
    org: "Larsen & Toubro Hydrocarbon Engineering",
    role: "Engineer, Proposal Team (International Operations)",
    category: "EPC proposals",
    period: "Apr 2020 – Mar 2021",
    location: "Hazira, India",
    summary:
      "An engineering, procurement, construction and commissioning (EPC) scope for LTDP-1, carried out in two phases. I worked on the electrical packages of the proposal: requisitions, vendor offers, quantities and costs.",
    highlights: [
      "Requisitions for distribution transformer, LV board, earthing and lightning protection",
      "Vendor offer review and technical queries for cables and containment",
      "MTOs, BOQs and cost sheets; hook-up and commissioning planning",
    ],
    sections: [
      {
        heading: "Material requisitions",
        items: [
          "Studied ADNOC's scope of work, standards, specifications and vendor drawings",
          "Prepared material requisitions for the distribution transformer and indoor LV distribution board at RP-1",
          "Prepared requisitions for ESP topside equipment, cable protection for crossings, cable trays and accessories, and miscellaneous electrical items",
          "Prepared requisitions for the earthing and lightning system, lighting system, and the lightning protection study service",
        ],
      },
      {
        heading: "Vendor offers & quantities",
        items: [
          "Reviewed vendor offers and issued technical queries for cable trays, electrical cables and cable protection systems",
          "Prepared material take-offs, BOQs and costing sheets for electrical bulk items",
          "Prepared weight and dimension data for electrical packages at RP-1",
          "Prepared and issued technical queries (TQs) to buyers",
        ],
      },
      {
        heading: "Planning",
        items: [
          "Helped prepare greenfield and brownfield electrical hook-up and commissioning work",
          "Helped prepare onshore and offshore vendor deputation sheets",
          "Worked across interdisciplinary teams to finalise reports to ADNOC's requirements",
        ],
      },
    ],
    tools: ["Material requisitions", "Technical bid evaluation", "TQs", "MTO & BOQ", "Cost estimation"],
    art: "grid",
  },
  {
    slug: "reliance-maintenance",
    title: "Operational Maintenance",
    client: "Reliance Industries Limited",
    org: "Larsen & Toubro Hydrocarbon Engineering",
    role: "Engineer, Operational Maintenance",
    category: "Maintenance & reporting",
    period: "Mar 2021 – Jun 2021",
    location: "Mumbai, India",
    summary:
      "Ongoing maintenance and upkeep of systems and equipment so they run efficiently and reliably. I prepared the reports and documentation behind the maintenance programme.",
    highlights: [
      "Routine inspection and preventive maintenance reports",
      "Emergency repair records and spare-parts management",
      "Reported outcomes to the head of the OEM department",
    ],
    sections: [
      {
        heading: "Reports & documentation",
        items: [
          "Routine inspection",
          "Preventive maintenance",
          "Emergency repairs",
          "Record keeping, spare-parts management, training and knowledge transfer",
        ],
      },
      {
        heading: "Teamwork",
        items: [
          "Worked with an eight-person team to finalise reports to the customer's requirements",
          "Communicated the outcomes to the head of the OEM department",
        ],
      },
    ],
    tools: ["Preventive maintenance", "Inspection reports", "Spares management"],
    art: "grid",
  },
  {
    slug: "series-elastic-actuator",
    title: "Series Elastic Actuator",
    client: "ISRO-funded · SysIdea Lab",
    org: "IIT Gandhinagar",
    role: "Junior Research Fellow",
    category: "Research & control",
    period: "Sep 2022 – May 2023",
    location: "Gandhinagar, India",
    summary:
      "Development and control of a series elastic actuator for better torque sensing and tracking, under Dr. Harish Palanthandalam Madapusi. The work ran from modelling a DC motor to building the test bench, designing PCBs and controlling a gripper that lifts objects without crushing them.",
    highlights: [
      "Modelling and closed-loop control of DC, BLDC and servo motors",
      "PCB design, milling and test-bench build",
      "Presented to ISRO and exhibited at Defence Expo 2022 and the G20 STEM Fair",
    ],
    sections: [
      {
        heading: "Technical work",
        items: [
          "Modelled and controlled a DC motor, then used it in the design of the series elastic actuator",
          "Aligned servo motors and interfaced them with a DC motor to achieve a constrained-motion network",
          "Interfaced a BLDC motor with ODrive v3.6 with velocity and position control",
          "Worked with Arduino Uno, STM32CubeIDE and the ODrive community software",
          "Designed PCBs in EasyEDA and milled them with Bantam Tools",
          "Built the DC motor test bench; basic CAD modelling and laser cutting",
        ],
      },
      {
        heading: "Related projects",
        items: [
          "Control of a gripper, CAD modelling and PCB design (Dec 2022)",
          "Modelling and control of a DC motor (Sep – Nov 2022)",
        ],
      },
      {
        heading: "Presenting & outreach",
        items: [
          "Presented the research to possible collaborators and investors, including Timetooth, Orangewoods and the Director of SAC ISRO",
          "Exhibited at Defence Expo 2022 (Land, Naval & Homeland Security Systems), 21 Oct 2022",
          "Core exhibitor for SysIdea Lab at the G20 STEM Fair and for visiting higher-secondary students",
          "Climate Action Now (CAN) training workshop, Jan 2023",
        ],
      },
    ],
    tools: ["MATLAB / Simulink", "STM32CubeIDE", "Arduino", "ODrive", "EasyEDA", "Bantam Tools", "CAD"],
    art: "motor",
  },
  {
    slug: "rooftop-solar-pv",
    title: "Rooftop Solar PV",
    client: "Kunthu Solar Pvt. Ltd.",
    org: "Kunthu Solar Pvt. Ltd.",
    role: "Junior Engineer",
    category: "Renewables",
    period: "Jan 2024 – Apr 2024",
    location: "Vadodara, India",
    summary:
      "Rooftop solar PV projects from site survey to commissioning, combining technical work with the budgeting, procurement and permits that get a system installed on time.",
    highlights: [
      "Site surveys, inspection and testing before handover",
      "Selected PV panels, inverters and batteries on quality and lead time",
      "Coordinated permits and approvals with the authorities",
    ],
    sections: [
      {
        heading: "Technical",
        items: [
          "Feasibility assessments and site surveys",
          "Inspection and testing of PV and associated equipment",
          "Engineering documentation for delivery and compliance",
        ],
      },
      {
        heading: "Project management",
        items: [
          "Budgeting: tracked project costs against the financial plan",
          "Procurement: selected PV panels, inverters and batteries on quality and delivery time",
          "Inventory: monitored incoming and outgoing stock",
          "Permits: coordinated with authorities for approvals and licences",
          "Worked across sales, design, procurement and installation teams",
        ],
      },
    ],
    tools: ["Solar PV", "Inverters & batteries", "Procurement", "Permitting"],
    art: "solar",
  },
  {
    slug: "msc-motor-optimisation",
    title: "Electromagnetic Motor Optimisation",
    client: "MSc Dissertation",
    org: "University of Nottingham",
    role: "MSc Electrical Engineering",
    category: "Simulation",
    period: "2024 – 2025",
    location: "Nottingham, UK",
    summary:
      "Electromagnetic modelling of an electric motor and optimisation of its materials using finite-element software.",
    highlights: [
      "Finite-element motor modelling in JMAG",
      "Material optimisation studies",
      "South Asia Postgraduate Excellence Scholarship",
    ],
    sections: [
      {
        heading: "Work",
        items: [
          "Built electromagnetic models of an electric motor",
          "Studied how material choices change motor performance",
          "Used JMAG and FEMM, with PLECS and LTspice for circuit simulation",
        ],
      },
      {
        heading: "Industry exposure",
        items: [
          "Visited the Power Electronics and Machines Centre (PEMC): electrical machines, power electronic drives and industrial projects",
          "Visited GE Vernova, Rugby (2025): electrical applications and power electronics integration",
        ],
      },
    ],
    tools: ["JMAG", "FEMM", "PLECS", "LTspice"],
    art: "field",
  },
  {
    slug: "humanoid-robot-electronics",
    title: "Humanoid Robot Electronics",
    client: "Apprenticeship",
    org: "British Institute of Technology",
    role: "Apprentice Electrical Engineer",
    category: "Circuit & PCB design",
    period: "Oct 2026 – Present",
    location: "London, UK",
    summary:
      "Circuits simulated in NI Multisim and PCBs laid out for a humanoid robot, taken through build, test and fault-finding.",
    highlights: [
      "Schematics and test records to documented procedures",
      "ESD and health & safety practice in a UK team",
      "Build, test and fault-finding",
    ],
    sections: [
      {
        heading: "Work",
        items: [
          "Simulated circuits in NI Multisim",
          "Laid out PCBs for the robot's electronics",
          "Built, tested and fault-found boards, keeping schematics and test records to documented procedures",
          "Followed ESD and health and safety practice",
        ],
      },
    ],
    tools: ["NI Multisim", "PCB layout", "Fault-finding"],
    art: "pcb",
  },
];

export const expertise = [
  {
    title: "Site delivery & quality",
    body: "Installation to approved drawings, carried through to a clean handover.",
    items: ["Pre-commissioning & SAT", "Inspection & test checklists", "Handover dossiers"],
  },
  {
    title: "Design & documentation",
    body: "Drawings and documents that hold up on site and in review.",
    items: ["SLD, schematic & layout drawings", "Specifications & TQs", "As-built mark-ups"],
  },
  {
    title: "Power & distribution",
    body: "The systems behind the switchboard, sized and routed properly.",
    items: ["LV distribution & lighting", "Earthing & lightning protection", "Cable sizing, MTO & BOQ"],
  },
  {
    title: "Control & embedded",
    body: "From motor drives to SCADA, modelled before it is built.",
    items: ["MATLAB / Simulink", "STM32, Arduino & ODrive", "Siemens PLC & WinCC SCADA"],
  },
];

export const process = [
  {
    title: "Review",
    body: "Check drawings, vendor documents and quantities against each other before anything is ordered or built.",
  },
  {
    title: "Plan",
    body: "Write the procedures, cable schedules and checklists the site team will actually work from.",
  },
  {
    title: "Install & test",
    body: "Work safely with site managers and contractors, then pre-commission and witness SAT with the client.",
  },
  {
    title: "Hand over",
    body: "As-built mark-ups and complete dossiers, so the client signs off once and with confidence.",
  },
];

export const experience = [
  { role: "Apprentice Electrical Engineer", org: "British Institute of Technology, London", period: "Oct 2026 – Present" },
  { role: "Library & Administration Assistant", org: "Nottingham Trent University", period: "May 2026 – Sep 2026" },
  { role: "Junior Engineer (Solar PV)", org: "Kunthu Solar, Vadodara", period: "Jan 2024 – Apr 2024" },
  { role: "Junior Research Fellow", org: "IIT Gandhinagar (ISRO-funded)", period: "Sep 2022 – May 2023" },
  { role: "Project Coordinator", org: "Haebix, Noida", period: "Jun 2021 – Sep 2022" },
  {
    role: "Electrical Engineer",
    org: "Larsen & Toubro Hydrocarbon Engineering",
    period: "Aug 2018 – Jun 2021",
    detail:
      "Prepared SOPs, tracked non-conformance material reports (NCMRs) and purchase requisitions, and verified packmaps.",
  },
] as { role: string; org: string; period: string; detail?: string }[];

export const education = [
  {
    degree: "MSc Electrical Engineering",
    school: "University of Nottingham, UK",
    period: "2024 – 2025",
    note: "South Asia Postgraduate Excellence Scholarship",
  },
  {
    degree: "BTech Electrical Engineering",
    school: "National Institute of Technology Agartala, India",
    period: "2014 – 2018",
    note: "North-Eastern Council Scholarship",
  },
];

export const certifications = [
  "Grid Management & Electricity Distribution — NERLDC",
  "PLC & SCADA Fundamentals — Institution of Engineers (India)",
  "MATLAB — Institution of Engineers (India)",
];

export const internships = [
  { org: "GE Vernova, Rugby", detail: "Electrical applications and power electronics integration (visit)", period: "2025" },
  { org: "Power Electronics and Machines Centre (PEMC)", detail: "Electrical machines, power electronic drives and industrial projects (visit)", period: "2025" },
  { org: "POWERGRID — NERLDC, Shillong", detail: "Summer internship: T&D losses, their causes and how to reduce them", period: "Jun 2017" },
  { org: "BHEL, Bengaluru", detail: "In-plant training: power plants, solar PV manufacturing and testing, excitation systems", period: "Dec 2016" },
  { org: "Air India Engineering Services, Kolkata", detail: "Electrical and instrument overhaul: motor testing, aircraft instruments, BITE", period: "Jun 2016" },
  { org: "CTTC (MSME), Kolkata", detail: "Industrial automation: Siemens PLC with SIMATIC Manager, and SCADA with WinCC", period: "Dec 2015 – Jan 2016" },
];

export const academicProjects = [
  { title: "Development and control of a series elastic actuator for improved torque sensing and tracking", place: "IIT Gandhinagar · ISRO-funded", period: "2022" },
  { title: "Control of a gripper, CAD modelling and PCB design", place: "IIT Gandhinagar", period: "Dec 2022" },
  { title: "Modelling and control of a DC motor", place: "IIT Gandhinagar", period: "Sep – Nov 2022" },
  { title: "Modelling and control of a three-phase grid-connected inverter system", place: "NIT Agartala", period: "2017 – 2018" },
  { title: "Design of a collector-modulated Class-C amplifier", place: "NIT Agartala", period: "Sep – Nov 2017" },
  { title: "Design of an IGBT driver circuit", place: "NIT Agartala", period: "Jul – Aug 2017" },
  { title: "Load flow analysis on IEEE 6, 9, 14, 26 and 30-bus test systems", place: "NIT Agartala · self-study", period: "Jan – Mar 2017" },
  { title: "Control of a two-rotor system (helicopter model)", place: "NIT Agartala", period: "Jul – Nov 2016" },
];

export const symposiums = [
  "Modelling, Simulation & Control of Renewable Energy Systems — short course, NSUT (Jun 2023)",
  "Role of Technology and Instrumentation in Air Quality Management in India — webinar (May 2023)",
  "Climate Action Now (CAN) workshop on sustainable technologies (Jan 2023)",
  "Redundantly Actuated Robots & Human Applications — IIT Gandhinagar (Oct 2022)",
  "Modern Power Systems & Challenges — NIT Agartala (Mar 2018)",
  "Emerging Trends in Renewable Energy — NIT Agartala (Mar 2018)",
  "Power Electronics and its Scope of Application in Northeast India — NIT Agartala (Aug 2017)",
];

export const skills = {
  technical: [
    { title: "Electrical safety & codes", body: "Safe practice, earthing, arc flash awareness and compliance with standards such as IEC." },
    { title: "Power electronics", body: "Power electronic devices and their applications, from IGBT drivers to inverters." },
    { title: "Control systems", body: "PID and feedback control and system identification, in MATLAB / Simulink." },
    { title: "Circuit design", body: "PCB design, construction and testing; electrical testing and troubleshooting." },
  ],
  software: [
    "MATLAB / Simulink", "PLECS", "LTspice", "JMAG", "FEMM", "NI Multisim",
    "Siemens PLC", "WinCC SCADA", "STM32CubeIDE", "Arduino", "Python", "C / C++",
    "EasyEDA", "CAD", "MS Office",
  ],
  soft: [
    "Teamwork", "Cross-functional coordination", "Leadership & decision-making", "Problem-solving",
    "Project management", "Analytical thinking", "Communication", "Time management",
    "Adaptability", "Attention to detail",
  ],
};

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native / bilingual" },
  { name: "Bengali", level: "Native / bilingual" },
  { name: "German", level: "Elementary" },
  { name: "Sanskrit", level: "Elementary" },
];

export const values = [
  "Collaborative team player with high ethical standards",
  "Self-motivated, with a passion for learning",
  "Enthusiastic about industrial innovation, automation and customer impact",
  "Committed to continuous personal and professional development",
  "Resilient, adaptable and results-oriented",
];

export const interests = {
  body: "Outside engineering I paint and take photographs, and I enjoy organising group activities and learning from people with different perspectives.",
  links: [
    { label: "Photography", handle: "@exploring_through_my_lens", href: "https://www.instagram.com/exploring_through_my_lens/" },
    { label: "Cooking", handle: "@my__cuisine_", href: "https://www.instagram.com/my__cuisine_/" },
  ],
};
