import { db } from "@/config/firebase";
import {
  addDoc,
  arrayUnion,
  collection,
  doc,
  updateDoc,
} from "firebase/firestore";

const CreateEventHelper = async (event: any, userId: string) => {
  const docRef = await addDoc(collection(db, "events"), {
    title: event.title,
    description: event.description,
    creatorId: userId,
    createdAt: new Date(),
    date: event.date,
    time: event.time,
    location: event.location,
    invites: [userId],
  });

  const newGroupId = docRef.id;

  const userDocRef = doc(db, "users", userId);
  await updateDoc(userDocRef, {
    createdGroups: arrayUnion(newGroupId),
    joinedGroups: arrayUnion(newGroupId),
  });
};

export { CreateEventHelper };
