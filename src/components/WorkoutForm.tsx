import React, { useState } from 'react';
import { Exercise, Workout, WorkoutSet } from '../types';

interface Props {
  onSave: (workout: Workout) => void;
}

export function WorkoutForm({ onSave }: Props) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState<WorkoutSet[]>([{ reps: 0, weight: 0 }]);

  function addSet() {
    setSets([...sets, { reps: 0, weight: 0 }]);
  }

  function updateSet(index: number, field: keyof WorkoutSet, value: number) {
    const updated = [...sets];
    updated[index] = { ...updated[index], [field]: value };
    setSets(updated);
  }

  function removeSet(index: number) {
    setSets(sets.filter((_, i) => i !== index));
  }

  function addExercise() {
    if (!exerciseName.trim()) return;
    const exercise: Exercise = {
      id: crypto.randomUUID(),
      name: exerciseName.trim(),
      sets: sets.filter(s => s.reps > 0),
    };
    setExercises([...exercises, exercise]);
    setExerciseName('');
    setSets([{ reps: 0, weight: 0 }]);
  }

  function removeExercise(id: string) {
    setExercises(exercises.filter(e => e.id !== id));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (exercises.length === 0) return;
    const workout: Workout = {
      id: crypto.randomUUID(),
      date,
      exercises,
    };
    onSave(workout);
    setExercises([]);
    setDate(new Date().toISOString().split('T')[0]);
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <h2>Log Workout</h2>

      <label>
        Date
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </label>

      <div className="exercise-input">
        <h3>Add Exercise</h3>
        <input
          type="text"
          placeholder="Exercise name (e.g. Bench Press)"
          value={exerciseName}
          onChange={e => setExerciseName(e.target.value)}
        />

        <div className="sets-list">
          {sets.map((set, i) => (
            <div key={i} className="set-row">
              <span className="set-label">Set {i + 1}</span>
              <input
                type="number"
                placeholder="Reps"
                min={0}
                value={set.reps || ''}
                onChange={e => updateSet(i, 'reps', parseInt(e.target.value) || 0)}
              />
              <input
                type="number"
                placeholder="Weight (lbs)"
                min={0}
                value={set.weight || ''}
                onChange={e => updateSet(i, 'weight', parseInt(e.target.value) || 0)}
              />
              {sets.length > 1 && (
                <button type="button" className="btn-remove" onClick={() => removeSet(i)}>
                  &times;
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="exercise-actions">
          <button type="button" className="btn-secondary" onClick={addSet}>+ Add Set</button>
          <button type="button" className="btn-primary" onClick={addExercise}>Add Exercise</button>
        </div>
      </div>

      {exercises.length > 0 && (
        <div className="exercise-preview">
          <h3>Exercises in this workout</h3>
          {exercises.map(ex => (
            <div key={ex.id} className="exercise-card">
              <div className="exercise-header">
                <strong>{ex.name}</strong>
                <button type="button" className="btn-remove" onClick={() => removeExercise(ex.id)}>
                  &times;
                </button>
              </div>
              <div className="exercise-sets">
                {ex.sets.map((s, i) => (
                  <span key={i} className="set-badge">
                    {s.reps} reps @ {s.weight} lbs
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <button type="submit" className="btn-save" disabled={exercises.length === 0}>
        Save Workout
      </button>
    </form>
  );
}
