export type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

export type Application = {
  id: number;
  company: string;
  role: string;
  status: ApplicationStatus;
  appliedOn: string;
};