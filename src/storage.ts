import { Workout } from './types';

const STORAGE_KEY = 'gym-tracker-workouts';

export function loadWorkouts(): Workout[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveWorkouts(workouts: Workout[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}
