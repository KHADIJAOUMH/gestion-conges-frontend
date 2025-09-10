import { AppUser } from "./app-user";
import { TypeConge } from "./type-conge";

export type CongeStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface Conge {
  id?: number;
  dateDebut: string;     
  dateFin: string;       
  motif?: string;
  status?: CongeStatus;
   userId?: number;
  username?: string; 
  typeCongeId?: number;
  typeCongeName?: string;
}


export interface CongeFormData {
  dateDebut: string;
  dateFin: string;
  motif?: string;
  typeCongeId: number;   
}

export interface CongeUpdateData {
  dateDebut?: string;
  dateFin?: string;
  motif?: string;
  status?: CongeStatus;
  typeCongeId?: number;
}

