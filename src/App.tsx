import React, { useState, useEffect } from 'react';
import { Workout } from './types';
import { loadWorkouts, saveWorkouts } from './storage';
import { WorkoutForm } from './components/WorkoutForm';
import { WorkoutHistory } from './components/WorkoutHistory';
import './App.css';

function App() {
  const [workouts, setWorkouts] = useState<Workout[]>(loadWorkouts);

  useEffect(() => {
    saveWorkouts(workouts);
  }, [workouts]);

  function handleSave(workout: Workout) {
    setWorkouts(prev => [...prev, workout]);
  }

  function handleDelete(id: string) {
    setWorkouts(prev => prev.filter(w => w.id !== id));
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Gym Tracker</h1>
      </header>
      <main className="app-main">
        <WorkoutForm onSave={handleSave} />
        <WorkoutHistory workouts={workouts} onDelete={handleDelete} />
      </main>
    </div>
  );
}

export default App;
