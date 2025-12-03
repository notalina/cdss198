import { ReactNode } from 'react';

export interface Position {
  x: number;
  y: number;
}

export interface Topic {
  id: number;
  title: string;
  icon: ReactNode;
  prompt: string;
  content: ReactNode;
  position: Position; // Percentage 0-100
}

export interface MouseState {
  x: number;
  y: number;
}

export interface VelocityState {
  x: number;
  y: number;
}