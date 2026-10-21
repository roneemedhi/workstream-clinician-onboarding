export type Stage = "credential" | "compliance" | "activation";

export interface Provider {
  id: string;
  name: string;
  specialty: string;
  license: string;
  state: string;
  submittedDaysAgo: number;
  stage: Stage;
  flagged?: boolean;
  avatarColor: string;
  initials: string;
}

export const STAGES: { id: Stage; title: string; subtitle: string; accent: string }[] = [
  {
    id: "credential",
    title: "Credential Verification",
    subtitle: "Confirming licenses & education",
    accent: "amber",
  },
  {
    id: "compliance",
    title: "Compliance Auditing",
    subtitle: "Background & regulatory checks",
    accent: "sky",
  },
  {
    id: "activation",
    title: "Final Activation",
    subtitle: "Enrollment & first-day readiness",
    accent: "emerald",
  },
];

export const INITIAL_PROVIDERS: Provider[] = [
  {
    id: "p-001",
    name: "Dr. Maya Hernandez",
    specialty: "Family Medicine",
    license: "MD-118204",
    state: "TX",
    submittedDaysAgo: 6,
    stage: "credential",
    avatarColor: "bg-rose-500",
    initials: "MH",
  },
  {
    id: "p-002",
    name: "Dr. Eli Tanaka",
    specialty: "Cardiology",
    license: "MD-220913",
    state: "CA",
    submittedDaysAgo: 4,
    stage: "credential",
    flagged: true,
    avatarColor: "bg-sky-500",
    initials: "ET",
  },
  {
    id: "p-003",
    name: "Dr. Priya Raman",
    specialty: "Pediatrics",
    license: "DO-77510",
    state: "NY",
    submittedDaysAgo: 9,
    stage: "credential",
    avatarColor: "bg-violet-500",
    initials: "PR",
  },
  {
    id: "p-004",
    name: "Dr. Jonas Whitfield",
    specialty: "Internal Medicine",
    license: "MD-330541",
    state: "FL",
    submittedDaysAgo: 11,
    stage: "compliance",
    avatarColor: "bg-emerald-500",
    initials: "JW",
  },
  {
    id: "p-005",
    name: "Dr. Sofia Almeida",
    specialty: "Dermatology",
    license: "MD-992018",
    state: "IL",
    submittedDaysAgo: 13,
    stage: "compliance",
    avatarColor: "bg-amber-500",
    initials: "SA",
  },
  {
    id: "p-006",
    name: "Dr. Marcus Bell",
    specialty: "Emergency Medicine",
    license: "MD-440772",
    state: "GA",
    submittedDaysAgo: 15,
    stage: "compliance",
    flagged: true,
    avatarColor: "bg-teal-500",
    initials: "MB",
  },
  {
    id: "p-007",
    name: "Dr. Lana Okonkwo",
    specialty: "Psychiatry",
    license: "MD-558309",
    state: "MD",
    submittedDaysAgo: 18,
    stage: "activation",
    avatarColor: "bg-indigo-500",
    initials: "LO",
  },
  {
    id: "p-008",
    name: "Dr. Henry Park",
    specialty: "Orthopedic Surgery",
    license: "MD-661204",
    state: "WA",
    submittedDaysAgo: 21,
    stage: "activation",
    avatarColor: "bg-cyan-500",
    initials: "HP",
  },
];
