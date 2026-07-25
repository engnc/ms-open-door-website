"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  Comment,
  ContactMessage,
  Database,
  Member,
  Post,
  Resource,
} from "./types";
import { createSeed } from "./seed";

const STORAGE_KEY = "msod:v1";

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

interface StoreValue {
  ready: boolean;
  members: Member[];
  posts: Post[];
  resources: Resource[];
  messages: ContactMessage[];
  currentMember: Member | null;
  isAdmin: boolean;
  getMember: (id: string) => Member | undefined;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  register: (
    name: string,
    email: string,
    password: string
  ) => { ok: boolean; error?: string };
  addPost: (content: string, image: string | null) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  deletePost: (postId: string) => void;
  addResource: (data: {
    title: string;
    excerpt: string;
    body: string;
    tag: string;
    image: string | null;
  }) => void;
  updateResource: (
    id: string,
    data: Partial<Pick<Resource, "title" | "excerpt" | "body" | "tag" | "image">>
  ) => void;
  deleteResource: (id: string) => void;
  suspendMember: (id: string) => void;
  activateMember: (id: string) => void;
  addContactMessage: (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<Database>(() => createSeed());
  const [ready, setReady] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        // localStorage is unavailable during SSR, so it can only be read post-mount
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDb(JSON.parse(raw));
      }
    } catch {
      // ignore corrupt storage, fall back to seed
    }
    hydrated.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {
      // storage full or unavailable; ignore in prototype
    }
  }, [db]);

  const currentMember = useMemo(
    () => db.members.find((m) => m.id === db.sessionMemberId) ?? null,
    [db.members, db.sessionMemberId]
  );

  const getMember = useCallback(
    (id: string) => db.members.find((m) => m.id === id),
    [db.members]
  );

  const login = useCallback(
    (email: string, password: string) => {
      const member = db.members.find(
        (m) => m.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (!member) return { ok: false, error: "Bu e-posta ile kayıtlı üye bulunamadı." };
      if (member.password !== password)
        return { ok: false, error: "Şifre hatalı." };
      if (member.status === "suspended")
        return {
          ok: false,
          error: "Hesabınız askıya alınmış. Lütfen yönetimle iletişime geçin.",
        };
      setDb((prev) => ({ ...prev, sessionMemberId: member.id }));
      return { ok: true };
    },
    [db.members]
  );

  const logout = useCallback(() => {
    setDb((prev) => ({ ...prev, sessionMemberId: null }));
  }, []);

  const register = useCallback(
    (name: string, email: string, password: string) => {
      const exists = db.members.some(
        (m) => m.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (exists) return { ok: false, error: "Bu e-posta zaten kayıtlı." };
      if (name.trim().length < 2)
        return { ok: false, error: "Lütfen adınızı girin." };
      if (password.length < 6)
        return { ok: false, error: "Şifre en az 6 karakter olmalı." };

      const member: Member = {
        id: uid("m"),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        bio: "",
        role: "member",
        status: "active",
        joinedAt: new Date().toISOString(),
      };
      setDb((prev) => ({
        ...prev,
        members: [...prev.members, member],
        sessionMemberId: member.id,
      }));
      return { ok: true };
    },
    [db.members]
  );

  const addPost = useCallback(
    (content: string, image: string | null) => {
      if (!currentMember) return;
      const post: Post = {
        id: uid("p"),
        authorId: currentMember.id,
        content: content.trim(),
        image,
        createdAt: new Date().toISOString(),
        likes: [],
        comments: [],
      };
      setDb((prev) => ({ ...prev, posts: [post, ...prev.posts] }));
    },
    [currentMember]
  );

  const toggleLike = useCallback(
    (postId: string) => {
      if (!currentMember) return;
      setDb((prev) => ({
        ...prev,
        posts: prev.posts.map((p) => {
          if (p.id !== postId) return p;
          const has = p.likes.includes(currentMember.id);
          return {
            ...p,
            likes: has
              ? p.likes.filter((id) => id !== currentMember.id)
              : [...p.likes, currentMember.id],
          };
        }),
      }));
    },
    [currentMember]
  );

  const addComment = useCallback(
    (postId: string, content: string) => {
      if (!currentMember || !content.trim()) return;
      const comment: Comment = {
        id: uid("c"),
        authorId: currentMember.id,
        content: content.trim(),
        createdAt: new Date().toISOString(),
      };
      setDb((prev) => ({
        ...prev,
        posts: prev.posts.map((p) =>
          p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
        ),
      }));
    },
    [currentMember]
  );

  const deletePost = useCallback((postId: string) => {
    setDb((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }));
  }, []);

  const addResource = useCallback(
    (data: {
      title: string;
      excerpt: string;
      body: string;
      tag: string;
      image: string | null;
    }) => {
      if (!currentMember) return;
      const resource: Resource = {
        id: uid("r"),
        title: data.title.trim(),
        excerpt: data.excerpt.trim(),
        body: data.body.trim(),
        tag: data.tag.trim() || "Genel",
        image: data.image,
        authorId: currentMember.id,
        createdAt: new Date().toISOString(),
      };
      setDb((prev) => ({ ...prev, resources: [resource, ...prev.resources] }));
    },
    [currentMember]
  );

  const updateResource = useCallback(
    (
      id: string,
      data: Partial<
        Pick<Resource, "title" | "excerpt" | "body" | "tag" | "image">
      >
    ) => {
      setDb((prev) => ({
        ...prev,
        resources: prev.resources.map((r) =>
          r.id === id ? { ...r, ...data } : r
        ),
      }));
    },
    []
  );

  const deleteResource = useCallback((id: string) => {
    setDb((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id),
    }));
  }, []);

  const suspendMember = useCallback((id: string) => {
    setDb((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === id ? { ...m, status: "suspended" } : m
      ),
    }));
  }, []);

  const activateMember = useCallback((id: string) => {
    setDb((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === id ? { ...m, status: "active" } : m
      ),
    }));
  }, []);

  const addContactMessage = useCallback(
    (data: { name: string; email: string; subject: string; message: string }) => {
      const message: ContactMessage = {
        id: uid("msg"),
        ...data,
        createdAt: new Date().toISOString(),
      };
      setDb((prev) => ({ ...prev, messages: [message, ...prev.messages] }));
    },
    []
  );

  const value: StoreValue = {
    ready,
    members: db.members,
    posts: db.posts,
    resources: db.resources,
    messages: db.messages,
    currentMember,
    isAdmin: currentMember?.role === "admin",
    getMember,
    login,
    logout,
    register,
    addPost,
    toggleLike,
    addComment,
    deletePost,
    addResource,
    updateResource,
    deleteResource,
    suspendMember,
    activateMember,
    addContactMessage,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
