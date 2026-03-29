export interface Project {
  id: string;
  title: string;
  abstract: string;
  department: string;
  author: string;
  authorInitials: string;
  date: string;
  views: number;
  downloads: number;
  citations?: number;
  tags: string[];
  colorClass: string;
  status?: 'Published' | 'Pending' | 'Draft'; // Added status for profile management
  fileName?: string; // Added to track uploaded file name
  isHiddenFromFeed?: boolean; // New: If true, excludes from default home feed but allows search
}

export enum Department {
  CS = "Computer Science",
  Biology = "Biology",
  Business = "Business",
  MechEng = "Mechanical Eng",
  Arts = "Arts",
  Architecture = "Architecture"
}

export interface SubmissionData {
  title: string;
  department: string;
  year: number;
  abstract: string;
}

export interface Activity {
  id: string;
  type: 'submission' | 'approval' | 'citation' | 'comment';
  projectTitle: string;
  timestamp: string;
  status?: string;
  details?: string;
  isUndoable?: boolean;
}