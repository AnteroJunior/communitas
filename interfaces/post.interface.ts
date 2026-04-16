import { Timestamp } from "firebase/firestore";

interface IPost {
  id: string;
  authorId: string;
  authorName: string;
  groupId?: string;
  content: string;
  imageUrl?: string;
  likes: string[];
  commentsCount: number;
  createdAt: Date | Timestamp;
}

export type { IPost };

