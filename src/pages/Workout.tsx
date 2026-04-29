import { useState } from 'react'

const workouts = [
  { name: 'Squat', target: 'Legs & glutes', advice: 'Keep your back straight and descend until thighs are parallel.' },
  { name: 'Push-up', target: 'Chest & core', advice: 'Keep a straight plank line and lower under control.' },
  { name: 'Plank', target: 'Core strength', advice: 'Breathe steadily and avoid dropping the hips.' },
]

export default function Workout() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [reps, setReps] = useState(12)
  const selected = workouts[selectedIndex]

  return (
    <section className="page page-workout">
      <header className="page-header">
        <div>
          <p className="eyebrow">AI Trainer</p>
          <h1>Workout session insights</h1>
          <p className="intro">
            Simulated exercise tracking with corrective form advice and rep summaries.
          </p>
        </div>

        <div className="status-pill">
          <span>Active routine</span>
          <strong>60 min goal</strong>
        </div>
      </header>

      <div className="workout-grid">
        <div className="selector-panel">
          <h2>Choose exercise</h2>
          <div className="button-row">
            {workouts.map((workout, index) => (
              <button
                key={workout.name}
                type="button"
                className={index === selectedIndex ? 'primary' : 'secondary'}
                onClick={() => setSelectedIndex(index)}
              >
                {workout.name}
              </button>
            ))}
          </div>

          <div className="workout-card">
            <p><strong>Target:</strong> {selected.target}</p>
            <p>{selected.advice}</p>
          </div>
        </div>

        <div className="stats-panel">
          <div className="stat-card">
            <span>Reps completed</span>
            <strong>{reps}</strong>
          </div>
          <div className="stat-card">
            <span>Form score</span>
            <strong>88%</strong>
          </div>
          <div className="stat-card">
            <span>Calories burned</span>
            <strong>230 kcal</strong>
          </div>
          <div className="slider-card">
            <label htmlFor="reps">Adjust reps</label>
            <input
              id="reps"
              type="range"
              min="5"
              max="25"
              value={reps}
              onChange={(event) => setReps(Number(event.target.value))}
            />
            <p>{reps} repetitions</p>
          </div>
        </div>
      </div>
    </section>
  )
}
