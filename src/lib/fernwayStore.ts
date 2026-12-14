import fs from "fs";
import path from "path";
import type {
  RegistrationStatus,
  ContactStatus,
  TripRegistration,
  ContactInquiry,
} from "./fernwayTypes";

export type { RegistrationStatus, ContactStatus, TripRegistration, ContactInquiry };

interface StoreData {
  registrations: TripRegistration[];
  contacts: ContactInquiry[];
}

const DATA_FILE = path.join("/tmp", "fernway_staging_data.json");

function readStore(): StoreData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      return {
        registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
        contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      };
    }
  } catch {
    // ignore read errors and fallback to empty
  }
  return { registrations: [], contacts: [] };
}

function writeStore(data: StoreData) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // ignore write errors in read-only environments
  }
}

export function getRegistrations(): TripRegistration[] {
  return readStore().registrations;
}

export function addRegistration(reg: TripRegistration): TripRegistration {
  const store = readStore();
  store.registrations.unshift(reg);
  writeStore(store);
  return reg;
}

export function updateRegistrationStatus(id: string, status: RegistrationStatus): TripRegistration | null {
  const store = readStore();
  const idx = store.registrations.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  store.registrations[idx].status = status;
  writeStore(store);
  return store.registrations[idx];
}

export function getContacts(): ContactInquiry[] {
  return readStore().contacts;
}

export function addContact(contact: ContactInquiry): ContactInquiry {
  const store = readStore();
  store.contacts.unshift(contact);
  writeStore(store);
  return contact;
}

export function updateContactStatus(id: string, status: ContactStatus): ContactInquiry | null {
  const store = readStore();
  const idx = store.contacts.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  store.contacts[idx].status = status;
  writeStore(store);
  return store.contacts[idx];
}
