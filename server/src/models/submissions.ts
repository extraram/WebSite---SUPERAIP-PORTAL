export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  organization: string;
  designation: string;
  country: string;
  type: "enterprise" | "government" | "education" | "partner" | "investor" | "media" | "individual";
  subject: string;
  message: string;
  source: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: Date;
  updatedAt: Date;
}

export interface DemoRequest {
  name: string;
  email: string;
  phone: string;
  organization: string;
  designation: string;
  country: string;
  industry: string;
  products: string[];
  useCase: string;
  format: "online" | "onsite" | "pilot";
  preferredDate: Date;
  teamSize: string;
  specificRequirements: string;
  status: "pending" | "scheduled" | "completed" | "cancelled";
}
