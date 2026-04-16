import { Timestamp } from "firebase/firestore";

interface IEvent {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  createdAt: Date | Timestamp;
  date: Date | Timestamp;
  time: string;
  location: string;
  invites: string[];
  maxInvites?: number | null;
  global: boolean;
  coverImageUrl?: string;
}

export type { IEvent };

