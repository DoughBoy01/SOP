import { create } from 'zustand';
import { SOP, User, Comment } from '../types';

interface SOPStore {
  sops: SOP[];
  currentUser: User;
  comments: Comment[];
  loading: boolean;
  addSOP: (sop: SOP) => void;
  updateSOP: (id: string, sop: Partial<SOP>) => void;
  deleteSOP: (id: string) => void;
  addComment: (comment: Comment) => void;
}

const currentUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces',
};

const initialSOPs: SOP[] = [
  {
    id: '1',
    title: 'Customer Onboarding Process',
    description: 'Standard procedure for onboarding new customers',
    category: 'Customer Service',
    status: 'published',
    version: 1.0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: currentUser,
    assignees: [currentUser],
    attachments: [],
    content: '# Customer Onboarding\n\n1. Initial Contact\n2. Requirements Gathering\n3. Account Setup\n4. Training Session\n5. Follow-up',
    tags: ['customer-service', 'onboarding'],
  },
];

export const useSOPStore = create<SOPStore>((set) => ({
  sops: initialSOPs,
  currentUser,
  comments: [],
  loading: false,
  addSOP: (sop) => set((state) => ({ sops: [...state.sops, sop] })),
  updateSOP: (id, updatedSOP) =>
    set((state) => ({
      sops: state.sops.map((sop) =>
        sop.id === id ? { ...sop, ...updatedSOP } : sop
      ),
    })),
  deleteSOP: (id) =>
    set((state) => ({
      sops: state.sops.filter((sop) => sop.id !== id),
    })),
  addComment: (comment) =>
    set((state) => ({
      comments: [...state.comments, comment],
    })),
}));