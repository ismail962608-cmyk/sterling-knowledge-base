export type AppRole = "admin" | "manager" | "marketing";

export type RoleAccount = {
  role: AppRole;
  label: string;
  description: string;
  email: string;
  password: string;
  fullName: string;
};

/** Demo accounts — credentials are set automatically, the user only picks a role. */
export const ROLE_ACCOUNTS: RoleAccount[] = [
  {
    role: "admin",
    label: "Administrator",
    description: "Approves, publishes and manages every resort",
    email: "administrator@sterling.internal",
    password: "Sterling#Admin2026",
    fullName: "Sterling Administrator",
  },
  {
    role: "manager",
    label: "Resort Manager",
    description: "Creates and submits content for their resort",
    email: "resort.manager@sterling.internal",
    password: "Sterling#Manager2026",
    fullName: "Resort Manager",
  },
  {
    role: "marketing",
    label: "Marketing Manager",
    description: "Curates imagery and marketing copy across resorts",
    email: "marketing.manager@sterling.internal",
    password: "Sterling#Marketing2026",
    fullName: "Marketing Manager",
  },
];

export const ROLE_LABEL: Record<AppRole, string> = {
  admin: "Administrator",
  manager: "Resort Manager",
  marketing: "Marketing Manager",
};
