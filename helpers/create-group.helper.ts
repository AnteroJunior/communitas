import { db } from "@/config/firebase";
import { IGroup } from "@/interfaces/group.interface";
import {
  addDoc,
  arrayUnion,
  collection,
  doc,
  updateDoc,
} from "firebase/firestore";

const CreateGroupHelper = async (event: Partial<IGroup>, userId: string) => {
  const docRef = await addDoc(collection(db, "groups"), {
    name: event.name,
    description: event.description,
    creatorId: userId,
    createdAt: new Date(),
    icon: event.icon,
    members: [userId],
  });

  const newGroupId = docRef.id;

  const userDocRef = doc(db, "users", userId);
  await updateDoc(userDocRef, {
    createdGroups: arrayUnion(newGroupId),
    joinedGroups: arrayUnion(newGroupId),
  });
};

export { CreateGroupHelper };
