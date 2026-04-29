export default function Progress() {
  return (
    <section className="page page-progress">
      <header className="page-header">
        <div>
          <p className="eyebrow">Performance</p>
          <h1>Progress and analytics</h1>
          <p className="intro">
            Track how your workouts, calories, and consistency have improved each week.
          </p>
        </div>
      </header>

      <div className="progress-grid">
        <div className="progress-card">
          <span>Workout consistency</span>
          <strong>4 / 5 sessions</strong>
          <p>Strong routine development with only one missed session.</p>
        </div>
        <div className="progress-card">
          <span>Strength gain</span>
          <strong>+12%</strong>
          <p>Improved rep output and lifting control from last week.</p>
        </div>
        <div className="progress-card">
          <span>Nutrition adherence</span>
          <strong>89%</strong>
          <p>Meal plan compliance is high with consistent portion control.</p>
        </div>
        <div className="progress-card">
          <span>Motivation score</span>
          <strong>8.5 / 10</strong>
          <p>Good engagement level through coaching and reminders.</p>
        </div>
      </div>
    </section>
  )
}
