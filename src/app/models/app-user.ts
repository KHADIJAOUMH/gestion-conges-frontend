import { Conge } from "./conge";

export interface AppUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string; // ISO string
  roles: string[];
  cin: string;
}

export interface AppUserFormData {
  username: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  roles: string[];
  cin : string;
}

