const features = [
  { title: 'Workout Detection', description: 'Use AI posture cues and rep counting to improve form.' },
  { title: 'Diet & Nutrition', description: 'Personalized meal planning and calorie guidance.' },
  { title: 'Progress Tracking', description: 'Review your weekly performance and analytics.' },
  { title: 'Virtual Coach', description: 'Chat with a fitness assistant for motivation and tips.' },
]

export default function Home() {
  return (
    <section className="page page-home">
      <header className="page-header">
        <div>
          <p className="eyebrow">AI Gym & Fitness Assistant</p>
          <h1>Build strength, nutrition, and routine smarter.</h1>
          <p className="intro">
            A complete React-based fitness dashboard with workout guidance, diet planning, progress analytics, and coach interaction.
          </p>
        </div>
      </header>

      <div className="overview-cards">
        {features.map((feature) => (
          <article key={feature.title} className="card feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <span>Weekly Goals</span>
          <strong>95%</strong>
        </div>
        <div className="metric-card">
          <span>Calories</span>
          <strong>1,850 kcal</strong>
        </div>
        <div className="metric-card">
          <span>Workouts</span>
          <strong>4 sessions</strong>
        </div>
        <div className="metric-card">
          <span>Hydration</span>
          <strong>2.3 L</strong>
        </div>
      </div>
    </section>
  )
}
