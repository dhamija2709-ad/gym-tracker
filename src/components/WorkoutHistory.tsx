import React from 'react';
import { Workout } from '../types';

interface Props {
  workouts: Workout[];
  onDelete: (id: string) => void;
}

export function WorkoutHistory({ workouts, onDelete }: Props) {
  if (workouts.length === 0) {
    return <p className="empty-state">No workouts logged yet. Start by adding one above!</p>;
  }

  const sorted = [...workouts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="workout-history">
      <h2>Workout History</h2>
      {sorted.map(workout => (
        <div key={workout.id} className="workout-card">
          <div className="workout-card-header">
            <span className="workout-date">
              {new Date(workout.date + 'T00:00:00').toLocaleDateString(undefined, {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
            <button className="btn-remove" onClick={() => onDelete(workout.id)}>&times;</button>
          </div>
          {workout.exercises.map(ex => (
            <div key={ex.id} className="history-exercise">
              <strong>{ex.name}</strong>
              <div className="exercise-sets">
                {ex.sets.map((s, i) => (
                  <span key={i} className="set-badge">
                    {s.reps} &times; {s.weight} lbs
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="workout-summary">
            {workout.exercises.length} exercise{workout.exercises.length !== 1 ? 's' : ''} &middot;{' '}
            {workout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)} total sets
          </div>
        </div>
      ))}
    </div>
  );
}
