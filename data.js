// ============================================================
//  YOUR PORTFOLIO DATA — THIS IS THE ONLY FILE YOU NEED TO EDIT
//  Instructions:
//  - Change any text between the quote marks " "
//  - Do NOT delete commas, brackets, or curly braces { }
//  - Save the file, then push to GitHub — your site updates!
// ============================================================

const PORTFOLIO_DATA = {

  // ----------------------------------------------------------
  //  YOUR BASIC INFO
  // ----------------------------------------------------------
  name: "Mohanraj D.",
  tagline: "Biomedical Engineer",
  subtitle: "MS Biomedical Engineering · University of New Haven",
  location: "Connecticut, USA",
  email: "dmohanraj061@gmail.com",
  phone: "+1 (508) 475-8242",
  linkedin: "https://www.linkedin.com/in/mohanraj-d/",
  linkedinLabel: "linkedin.com/in/mohanraj-d",

  // ----------------------------------------------------------
  //  HERO STATS (the 4 numbers shown on the right side)
  // ----------------------------------------------------------
  stats: [
    { number: "2+",   label: "Years Experience" },
    { number: "200+", label: "Biosensors Built" },
    { number: "20+",  label: "Systems Qualified" },
    { number: "35+",  label: "Lab Experiments" },
  ],

  // ----------------------------------------------------------
  //  ABOUT ME — just edit the paragraphs below
  // ----------------------------------------------------------
  about: [
    "I am a Biomedical Engineer with a Master of Science from the University of New Haven, specializing in the intersection of diagnostic device development, quality assurance, and hands-on clinical equipment support.",
    "At Verralize (12-15 Molecular Diagnostics), I work at the frontlines of molecular diagnostic innovation — designing biosensors, conducting rigorous system validation, and ensuring 20+ diagnostic platforms operate at peak reliability. My work spans R&D experimentation, quality engineering, and biomedical equipment management.",
    "I am passionate about applying Lean Six Sigma principles, precision engineering, and regulatory compliance to advance diagnostic technology that makes a real impact on patient outcomes.",
  ],

  // ----------------------------------------------------------
  //  SKILLS — shown in the tabbed panel in the About section
  //  You can add or remove skills by adding/removing lines like:
  //  "Your Skill Here",
  // ----------------------------------------------------------
  skills: {
    BMET: [
      "Preventive Maintenance", "Corrective Maintenance", "Equipment Calibration",
      "IQ/OQ/PQ", "Circuit Schematics", "Root Cause Analysis",
      "ISO 13485", "Joint Commission", "3D Printing",
      "AutoCAD / Fusion 360", "CAPA", "Lean Six Sigma",
    ],
    "QA / QC": [
      "Medical Device Validation", "Process Validation", "SOPs",
      "Risk Assessment", "Deviation Reports", "CAPA Investigation",
      "Quality Control", "ISO 13485", "Lean Six Sigma DMAIC",
      "Documentation Control", "Regulatory Compliance",
    ],
    "R&D": [
      "Biosensor Fabrication", "Diagnostic Device Dev", "Experimental Design",
      "Sensitivity Testing", "Selectivity Testing", "MATLAB",
      "Minitab", "Python", "R (Statistical)",
      "CAD / 3D Prototyping", "Reagent Preparation",
    ],
  },

  // ----------------------------------------------------------
  //  WORK EXPERIENCE
  //  To add a new job, copy one whole block from { to },
  //  and paste it after the last one (before the closing ] )
  // ----------------------------------------------------------
  experience: [
    {
      role: "Biomedical Engineer",
      org: "Verralize · 12-15 Molecular Diagnostics",
      orgFull: "Verralize (12-15 Molecular Diagnostics) · CT, USA",
      date: "Jan 2024 – Present",
      bullets: [
        "Designed and fabricated 200+ biosensors and diagnostic components, improving analyte sensitivity, selectivity, and detection efficiency in molecular diagnostic platforms (PVY, H5N1, water contaminants).",
        "Performed PM/CM, calibration verification, electrical safety testing, and functional validation on 20+ biomedical systems, ensuring Joint Commission compliance.",
        "Executed IQ/OQ/PQ system qualification for 20+ diagnostic platforms; conducted 35+ analytical validation and performance verification experiments.",
        "Developed 25+ technical documents including validation protocols, SOPs, calibration records, risk assessments, and deviation reports in compliance with ISO 13485.",
        "Conducted root cause analysis (RCA) and CAPA investigations using Lean Six Sigma DMAIC methodology, reducing diagnostic equipment downtime by 25%.",
        "Diagnosed and resolved 25+ biosensor and instrumentation failures using circuit schematics and technical manuals.",
        "Designed device components using 3D printing and AutoCAD/Fusion 360 to implement performance-enhancing modifications.",
        "Delivered 5 technical device demonstrations to laboratory personnel and stakeholders; attended 2 industry conferences.",
      ],
    },
    {
      role: "BME Intern",
      org: "Deepam Hospital, India",
      orgFull: "Deepam Hospital · India",
      date: "Sep 2021 – Dec 2021",
      bullets: [
        "Assisted in preventive maintenance and inspection of ECG machines, defibrillators, patient monitors, syringe pumps, ventilators, dialysis machines, ultrasound systems, ICU monitors, and laboratory analyzers.",
        "Troubleshot equipment malfunctions using technical manuals and manufacturer specifications.",
        "Collaborated with physicians, nurses, and hospital staff to ensure equipment availability and safe operation.",
        "Assisted in maintaining maintenance records, service documentation, and equipment tracking logs.",
      ],
    },
    {
      role: "BME Trainee",
      org: "Murugan Hospital, India",
      orgFull: "Murugan Hospital · India",
      date: "Jan 2021 – Mar 2021",
      bullets: [
        "Supported preventive maintenance scheduling and inspection of biomedical equipment across clinical and laboratory departments.",
        "Assisted with calibration, functional testing, and troubleshooting of ECG systems, fetal dopplers, defibrillators, syringe pumps, ventilators, dialysis machines, and hematology analyzers.",
        "Participated in equipment documentation, asset tracking, and inventory management.",
      ],
    },
  ],

  // ----------------------------------------------------------
  //  EXPERTISE TRACKS — the 3 cards in the Expertise section
  //  Edit the title, description, and tags for each card
  // ----------------------------------------------------------
  tracks: [
    {
      icon: "🔬",
      title: "R&D · Device Innovation",
      desc: "Leading research and optimization of molecular diagnostic systems for water contaminants and viral pathogens. Rapid prototyping through CAD modeling and 3D printing with rigorous experimental design.",
      tags: ["Biosensor Fab", "Experimental Design", "3D Prototyping", "Python / MATLAB"],
    },
    {
      icon: "✅",
      title: "QA / QC · Validation",
      desc: "Comprehensive IQ/OQ/PQ system validation, CAPA investigation, and Lean Six Sigma DMAIC to ensure diagnostic platforms meet stringent regulatory and quality standards.",
      tags: ["IQ/OQ/PQ", "ISO 13485", "CAPA", "Risk Assessment"],
    },
    {
      icon: "🏥",
      title: "BMET · Clinical Support",
      desc: "Full lifecycle biomedical equipment management — preventive and corrective maintenance, troubleshooting, calibration, and ensuring Joint Commission compliance across 20+ systems.",
      tags: ["PM / CM", "Calibration", "RCA", "Joint Commission"],
    },
  ],

  // ----------------------------------------------------------
  //  EDUCATION
  //  To add a degree, copy one block from { to }, and paste it
  // ----------------------------------------------------------
  education: [
    {
      degree: "Master of Science — Biomedical Engineering",
      school: "University of New Haven, CT, USA",
      date: "Graduated January 2025",
    },
    {
      degree: "Bachelor of Engineering — Biomedical Engineering",
      school: "Anna University, India",
      date: "Graduated June 2022",
    },
  ],

  // ----------------------------------------------------------
  //  CERTIFICATIONS
  //  To add one, copy a block from { to }, and paste it
  // ----------------------------------------------------------
  certifications: [
    {
      icon: "🎯",
      name: "Lean Six Sigma Green Belt",
      date: "Issued January 2026",
    },
    {
      icon: "📋",
      name: "Medical Device Process Validation ISO 13485 — IQ OQ PQ",
      date: "Udemy · Issued February 2026",
    },
  ],

};
