import type { UserInfo } from 'firebase/auth';

export interface User {
  id: string;
  email: string | null;
  username: string | null;
  coins: number;
  providerData?: UserInfo[];
}

export interface Message {
  sender: 'user' | 'ai';
  text: string;
}