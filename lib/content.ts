// All site copy lives here — edit this file to update the portfolio.

export const profile = {
  name: "Payal Pal",
  role: "Electrical Engineer",
  location: "London, UK",
  email: "payalpal.work@gmail.com",
  // TODO: replace with your real LinkedIn profile URL
  linkedin: "https://www.linkedin.com/",
  cv: "/Payal_Pal_CV.pdf",
  status: "Right to work in the UK",
  intro:
    "I install, test and commission electrical systems — and make sure every drawing, checklist and dossier is right before handover.",
  statement:
    "From offshore EPC platforms for Saudi Aramco and ADNOC to solar PV and motor-drive research. I care about the quiet details that make a system safe to energise: checked quantities, clean schematics and records a client can sign off with confidence.",
};

export type Work = {
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  points: string[];
  art: "platform" | "grid" | "motor" | "solar" | "pcb" | "field";
};

export const works: Work[] = [
  {
    title: "Offshore Wellhead Platforms",
    client: "Saudi Aramco CRPO-27 · Larsen & Toubro",
    category: "Site delivery & commissioning",
    year: "2018 – 2020",
    summary:
      "Electrical and telecom installation for three offshore wellhead platforms, built to approved drawings at the fabrication yard.",
    points: [
      "Pre-commissioning procedures and SAT for UPS, switchrack, lighting, helideck and nav-aid systems",
      "MTOs checked against drawings and vendor documents before construction",
      "Introduced a cable consumption tracker across all three platforms",
    ],
    art: "platform",
  },
  {
    title: "Umm Shaif LTDP-1",
    client: "ADNOC · Larsen & Toubro",
    category: "EPC proposals",
    year: "2020 – 2021",
    summary:
      "Material requisitions and technical bid evaluation for an offshore greenfield and brownfield development.",
    points: [
      "Requisitions for distribution transformer, LV board, earthing and lightning protection",
      "Vendor offer review and technical queries for cables and containment",
      "MTOs, BOQs and cost sheets; hook-up and commissioning planning",
    ],
    art: "grid",
  },
  {
    title: "Closed-loop Motor Drives",
    client: "IIT Gandhinagar · ISRO-funded",
    category: "Research & control",
    year: "2022 – 2023",
    summary:
      "Design and test of closed-loop control for DC, BLDC and servo drives, from PCB to test bench.",
    points: [
      "PCB design, test bench build and fault diagnosis",
      "Findings presented to ISRO stakeholders",
      "Exhibited at the G20 STEM and Defence Expo events",
    ],
    art: "motor",
  },
  {
    title: "Rooftop Solar PV",
    client: "Kunthu Consultants",
    category: "Renewables",
    year: "2024",
    summary:
      "Site surveys, installation support and commissioning of rooftop solar PV systems before handover.",
    points: [
      "Feasibility assessments and site surveys",
      "Inspection and testing of PV and associated equipment",
      "Engineering documentation for delivery and compliance",
    ],
    art: "solar",
  },
  {
    title: "Electromagnetic Motor Optimisation",
    client: "University of Nottingham · MSc",
    category: "Dissertation",
    year: "2025",
    summary:
      "Electromagnetic modelling of an electric motor and optimisation of its materials in JMAG.",
    points: [
      "Finite-element motor modelling",
      "Material optimisation studies",
      "South Asia Postgraduate Excellence Scholarship",
    ],
    art: "field",
  },
  {
    title: "Humanoid Robot Electronics",
    client: "British Institute of Technology",
    category: "Circuit & PCB design",
    year: "2026 – Now",
    summary:
      "Circuits simulated in NI Multisim and PCBs laid out for a humanoid robot, taken through build, test and fault-finding.",
    points: [
      "Schematics and test records to documented procedures",
      "ESD and health & safety practice in a UK team",
      "Build, test and fault-finding",
    ],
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
    title: "Control & software",
    body: "From motor drives to SCADA, modelled before it is built.",
    items: ["MATLAB / Simulink", "Siemens PLC & WinCC SCADA", "NI Multisim & PCB layout"],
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
  { role: "Junior Engineer (Solar PV)", org: "Kunthu Consultants", period: "Mar 2024 – May 2024" },
  { role: "Junior Research Fellow", org: "IIT Gandhinagar (ISRO-funded)", period: "Sep 2022 – May 2023" },
  { role: "Project Coordinator", org: "Haebix", period: "Jun 2021 – Sep 2022" },
  { role: "Electrical Engineer", org: "Larsen & Toubro Hydrocarbon Engineering", period: "Aug 2018 – Jun 2021" },
];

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
