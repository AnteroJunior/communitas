export interface IGroup {
  id: string;
  name: string;
  description: string;
  members: string[];
  icon: string;
  creatorId?: string;
  createdAt?: Date;
}
