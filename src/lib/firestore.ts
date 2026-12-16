import type {
  DocumentData,
  FirestoreDataConverter,
  QueryDocumentSnapshot,
  Timestamp,
} from "firebase/firestore/lite";
import type { Job, Project } from "./types";

// The site only reads from Firestore, so writing is intentionally unsupported.
function readOnly<T>(
  fromDoc: (id: string, data: DocumentData) => T,
): FirestoreDataConverter<T> {
  return {
    toFirestore: () => {
      throw new Error("Writing to Firestore is not supported");
    },
    fromFirestore: (snap: QueryDocumentSnapshot) => fromDoc(snap.id, snap.data()),
  };
}

const toDate = (value: unknown): Date | undefined =>
  value ? (value as Timestamp).toDate() : undefined;

const toStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

export const jobConverter = readOnly<Job>((id, d) => ({
  id,
  company: d.company ?? "",
  role: d.role ?? "",
  startDate: toDate(d.start_date) ?? new Date(0),
  endDate: toDate(d.end_date),
  description: d.description ?? "",
  languages: toStringArray(d.languages),
}));

export const projectConverter = readOnly<Project>((id, d) => ({
  id,
  title: d.title ?? "",
  description: d.description ?? "",
  url: d.url || undefined,
  imageUrl: d.image_url || undefined,
  languages: toStringArray(d.languages),
}));
