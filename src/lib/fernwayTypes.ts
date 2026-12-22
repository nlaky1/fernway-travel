// Same values as the Google Sheet's dropdowns (Trip Summary counts depend on them).
export const REGISTRATION_STATUSES = ["Pending", "Paid – to verify", "Confirmed", "Cancelled", "Refunded"] as const;
export const CONTACT_STATUSES = ["New", "Replied", "Converted", "Closed"] as const;
export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];
export type ContactStatus = (typeof CONTACT_STATUSES)[number];

export interface TripRegistration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  destination: string;
  travelType: "Solo Traveler" | "Mother & Daughter" | "Friends / Sisters Duo" | "Custom Group";
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalCondition?: string;
  dietaryOrNotes: string;
  agreedSafetyCharter: boolean;
  status: RegistrationStatus;
  createdAt: string;
  // Filled when read back from the Google Sheet (admin portal only)
  source?: string;
  amountPaid?: string;
  paymentDate?: string;
  upiRef?: string;
  seatConfirmed?: string;
  adminNotes?: string;
  editable?: boolean; // false for hand-added rows without a Reg ID (edit those in the sheet)
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  destinationInterest: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
  source?: string;
  editable?: boolean;
}

export const TOUR_PACKAGES_LIST = [
  "Pachmarhi, Madhya Pradesh (7 – 9 Jan 2027)",
  "Gandhi Sagar, Madhya Pradesh (19 – 22 Jan 2027)",
  "Goa Coastal Retreat (15 – 19 Feb 2027)",
  "Vietnam Heritage & Halong Bay (14 – 20 Mar 2027)",
  "Chanderi Heritage & Silk (Upcoming 2027 • From Bhopal)",
  "Ujjain Sacred Mahakal Lok (Upcoming 2027 • From Bhopal)",
  "Maheshwar Ahilya Fort & Narmada (Upcoming 2027 • From Bhopal)",
];
