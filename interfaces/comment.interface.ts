import { Timestamp } from "firebase/firestore";

interface IComment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: Date | Timestamp;
}

export type { IComment };

