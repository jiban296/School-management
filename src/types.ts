export interface Student {
  id: string;
  name: string;
  grade: string;
  email: string;
  attendance: number;
  profileImage?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  profileImage?: string;
}

export interface Course {
  id: string;
  name: string;
  teacher: string;
  schedule: string;
  students: number;
}