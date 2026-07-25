export type Role = "member" | "admin";
export type MemberStatus = "active" | "suspended";

export interface Member {
  id: string;
  name: string;
  email: string;
  password: string;
  bio: string;
  role: Role;
  status: MemberStatus;
  joinedAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  image: string | null;
  createdAt: string;
  likes: string[];
  comments: Comment[];
}

export interface Resource {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  tag: string;
  image: string | null;
  authorId: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface Database {
  members: Member[];
  posts: Post[];
  resources: Resource[];
  messages: ContactMessage[];
  sessionMemberId: string | null;
}
