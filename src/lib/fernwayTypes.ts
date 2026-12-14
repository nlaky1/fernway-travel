export type RegistrationStatus = "Pending" | "Contacted" | "Confirmed" | "Cancelled";
export type ContactStatus = "New" | "Replied" | "Resolved";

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
  dietaryOrNotes: string;
  agreedSafetyCharter: boolean;
  status: RegistrationStatus;
  createdAt: string;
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
}

export const TOUR_PACKAGES_LIST = [
  "Pachmarhi, Madhya Pradesh (15 – 18 Dec 2026)",
  "Gandhi Sagar, Madhya Pradesh (19 – 22 Jan 2027)",
  "Goa Coastal Retreat (15 – 19 Feb 2027)",
  "Vietnam Heritage & Halong Bay (14 – 20 Mar 2027)",
  "Chanderi Heritage & Silk (Upcoming 2027 • From Bhopal)",
  "Ujjain Sacred Mahakal Lok (Upcoming 2027 • From Bhopal)",
  "Maheshwar Ahilya Fort & Narmada (Upcoming 2027 • From Bhopal)",
];
