export type Service = {
  slug: string;
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  tags: string[];
  intro: string[];
  deliver: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "plc-programming",
    label: "PLC programming",
    title: "New machines and retrofits",
    metaTitle: "PLC Programming Services",
    metaDescription:
      "PLC programming for new machines and retrofits: ladder, function block and structured text, interlocks, alarms and recipes. Clear programs your team can maintain.",
    summary:
      "Ladder, function block and structured text programs with clean I/O mapping, interlocks, alarms and recipe handling. Written so your maintenance team can read it.",
    tags: ["LADDER", "FBD", "ST", "SAFETY LOGIC"],
    intro: [
      "A PLC program decides how a machine behaves on its best day and on its worst. We write control logic for new machines and rewrite it for older ones that no longer run the way production needs.",
      "Every program is structured into clear sections, commented in plain language and tested against the sequence you actually run. When your maintenance team opens it a year from now, they can follow it.",
    ],
    deliver: [
      "Machine sequence written from your process description",
      "I/O list, tag naming and address map",
      "Interlocks, permissives and alarm handling",
      "Recipe, batch and counter logic where needed",
      "Communication with drives, HMI and robots",
      "Backup copy of the program and a short handover note",
    ],
    faqs: [
      {
        q: "Can you modify a PLC program someone else wrote?",
        a: "Yes. We read the existing program first, mark what each section does, and make the change in a way that does not disturb the rest. You get the updated backup and a note of what changed.",
      },
      {
        q: "What do you need to start PLC programming for a new machine?",
        a: "A description of how the machine should run, the I/O list or panel drawings, and the PLC and drive brands. If the I/O list does not exist yet, we can help prepare it.",
      },
    ],
  },
  {
    slug: "hmi-scada-development",
    label: "HMI & SCADA",
    title: "Screens operators understand",
    metaTitle: "HMI and SCADA Development",
    metaDescription:
      "HMI and SCADA development: operator screens, alarm lists, trends and production data logging that operators can use and supervisors can trust.",
    summary:
      "Operator panels, alarm lists, trends and production counters. Data logged so you can see why a machine slowed down last Tuesday.",
    tags: ["HMI", "SCADA", "ALARMS", "TRENDS"],
    intro: [
      "A good HMI shows an operator what the machine is doing and what to do next. A good SCADA system shows a supervisor how the whole line performed this shift.",
      "We design screens around the people using them: large controls, plain alarm text and one place to check status, so faults are found in minutes instead of hours.",
    ],
    deliver: [
      "Operator screens for run, setup and maintenance",
      "Alarm list with clear messages and history",
      "Trends for temperature, pressure, speed and counts",
      "Production counters, batch and shift data",
      "User levels so only the right people change settings",
      "Data export for reports",
    ],
    faqs: [
      {
        q: "Can you add an HMI to a machine that does not have one?",
        a: "Usually yes. If the PLC supports it, we add a panel, connect it to the existing tags and build screens for operators without changing how the machine runs.",
      },
      {
        q: "Can SCADA data be sent to a database or dashboard?",
        a: "Yes. We log values to a database and can build a dashboard on top of it. See our software development work for details.",
      },
    ],
  },
  {
    slug: "robotics-integration",
    label: "Robotics",
    title: "Robot cells that run, not just move",
    metaTitle: "Industrial Robot Programming and Integration",
    metaDescription:
      "Industrial robot programming and integration: cell commissioning, path and cycle-time tuning, PLC to robot communication and teach pendant training.",
    summary:
      "Robot programming, path and cycle-time tuning, PLC-to-robot handshake, cell commissioning and operator training on the teach pendant.",
    tags: ["PROGRAMMING", "INTEGRATION", "TRAINING"],
    intro: [
      "A robot that moves is easy. A robot cell that loads, handles faults, restarts after an e-stop and keeps its cycle time is the real job.",
      "We program the robot, connect it to the PLC and sensors, and commission the full cell so operators can run it without calling us.",
    ],
    deliver: [
      "Robot programs for pick and place, handling, welding and palletising",
      "PLC to robot signal handshake and recovery logic",
      "Path optimisation and cycle-time improvement",
      "Safety zone and e-stop restart checks",
      "Teach pendant training for operators and maintenance",
      "Program backups and a handover note",
    ],
    faqs: [
      {
        q: "Can you improve the cycle time of an existing robot?",
        a: "Often yes. We review the path, waits and handshake signals, then tune the program and measure the result before and after.",
      },
      {
        q: "Do you train our staff on the robot?",
        a: "Yes. Training is done on your own robot, covering jogging, program selection, fault recovery and safe restart.",
      },
    ],
  },
  {
    slug: "machine-troubleshooting",
    label: "Troubleshooting",
    title: "Machine down? We trace the fault",
    metaTitle: "Machine Troubleshooting and Breakdown Support",
    metaDescription:
      "Machine troubleshooting and breakdown support: PLC, sensor, drive and communication faults traced on live machines, then fixed and tested.",
    summary:
      "Fault finding on live machines: sensors, drives, communication, wiring and program logic. Fix, test run and a written note of what changed.",
    tags: ["BREAKDOWN", "DIAGNOSIS", "REPAIR"],
    intro: [
      "When a machine stops, every hour of downtime costs money. We work in a fixed order: make it safe, read the fault, trace it, fix it and prove it, so we do not replace parts that were fine.",
      "Because we write PLC programs ourselves, we can read the logic as well as test the wiring. That finds faults that are only visible in the program.",
    ],
    deliver: [
      "Safe isolation and a check of the e-stop and safety circuits",
      "PLC, drive, HMI and robot diagnostics read before anything is touched",
      "Fault traced through the program, I/O, wiring, sensor or network",
      "Repair or program correction, then repeated test cycles",
      "Short written record of the cause and the change",
      "Advice on preventing the same fault",
    ],
    faqs: [
      {
        q: "What should I send when I report a machine breakdown?",
        a: "The machine make and model, the PLC brand, any fault message, what the machine was doing when it stopped, and photos of the panel or HMI screen. A recent program backup also helps.",
      },
      {
        q: "Can you find a fault that happens only occasionally?",
        a: "Often yes. We use the PLC's own monitoring and data logging to catch the machine in the act, then trace the signal that dropped.",
      },
    ],
  },
  {
    slug: "machine-commissioning",
    label: "Commissioning & operation",
    title: "Start-up through handover",
    metaTitle: "Machine Commissioning and Operator Training",
    metaDescription:
      "Machine commissioning and operator training: start-up, trial runs, parameter tuning and handover so new machines reach production quickly.",
    summary:
      "Trial runs, parameter tuning, first production batches and operator training, so the machine runs the way it was meant to from day one.",
    tags: ["START-UP", "TUNING", "OPERATOR TRAINING"],
    intro: [
      "Commissioning is where a machine meets real product, real operators and real shift pressure. We stay through the first runs and adjust the program, drives and sensors until the machine is stable.",
      "We also train the people who will run it, so the operating knowledge stays with your team after we leave.",
    ],
    deliver: [
      "Point-to-point check of I/O, sensors and actuators",
      "Dry runs, then trial runs with product",
      "Drive, servo and temperature parameter tuning",
      "Operator training on start, stop, changeover and fault reset",
      "Maintenance walkthrough of the panel and program",
      "Final backups and handover documents",
    ],
    faqs: [
      {
        q: "Can you commission a machine built by someone else?",
        a: "Yes. We need the drawings, the program backup and access to the machine. We confirm the I/O and sequence first, then tune it for production.",
      },
      {
        q: "How long does commissioning take?",
        a: "It depends on the machine. After a short review of the scope we give an estimate in days, not a guess.",
      },
    ],
  },
  {
    slug: "special-purpose-machines",
    label: "Special purpose machines",
    title: "Controls for one-off builds",
    metaTitle: "Special Purpose Machine (SPM) Automation",
    metaDescription:
      "Control design for special purpose machines and test rigs: panel logic, motion, sensors and the sequence that ties them together.",
    summary:
      "Control design for custom machines and test rigs: panel logic, motion, sensors and the sequence that ties them together.",
    tags: ["SPM", "MOTION", "TEST RIGS"],
    intro: [
      "A special purpose machine has no catalogue to copy from. The control system has to be designed around the exact job the machine does.",
      "We help choose the controller, define the sequence and write the program, then work with your mechanical team through build and trial.",
    ],
    deliver: [
      "Control concept and PLC selection",
      "Sequence of operation written with your team",
      "Program for pneumatics, servo and stepper motion, and sensors",
      "Operator interface with manual and automatic modes",
      "Test and trial support during machine build",
      "Documentation for later maintenance",
    ],
    faqs: [
      {
        q: "Can you help before the machine is built?",
        a: "Yes. Early help with the control concept often avoids rework later, such as missing sensors or a controller with too few I/O points.",
      },
      {
        q: "Do you supply the control panel?",
        a: "Our focus is programming and commissioning. We can work with your panel builder and check the panel against the I/O list.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
