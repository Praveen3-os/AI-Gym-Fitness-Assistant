import { useMemo, useState } from 'react'

const plans = {
  lose: ['Oatmeal with berries', 'Grilled chicken salad', 'Vegetable soup'],
  maintain: ['Smoothie bowl', 'Quinoa bowl with salmon', 'Stir-fry vegetables'],
  gain: ['Peanut butter toast', 'Lean beef rice bowl', 'Greek yogurt with nuts'],
}

export default function Nutrition() {
  const [height, setHeight] = useState(170)
  const [weight, setWeight] = useState(68)
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain')

  const bmi = useMemo(() => (weight / ((height / 100) ** 2)).toFixed(1), [height, weight])
  const bmiValue = Number(bmi)
  const mealPlan = plans[goal]

  return (
    <section className="page page-nutrition">
      <header className="page-header">
        <div>
          <p className="eyebrow">Diet Coach</p>
          <h1>Nutrition plan preview</h1>
          <p className="intro">
            Personalize your day with a simple meal plan, calorie target, and body metrics.
          </p>
        </div>
      </header>

      <div className="nutrition-grid">
        <div className="input-panel">
          <div className="field-row">
            <label htmlFor="height">Height (cm)</label>
            <input id="height" type="number" value={height} min={120} max={220} onChange={(event) => setHeight(Number(event.target.value))} />
          </div>
          <div className="field-row">
            <label htmlFor="weight">Weight (kg)</label>
            <input id="weight" type="number" value={weight} min={40} max={140} onChange={(event) => setWeight(Number(event.target.value))} />
          </div>
          <div className="field-row">
            <label>Goal</label>
            <select value={goal} onChange={(event) => setGoal(event.target.value as 'lose' | 'maintain' | 'gain')}>
              <option value="lose">Lose weight</option>
              <option value="maintain">Maintain weight</option>
              <option value="gain">Gain muscle</option>
            </select>
          </div>
          <div className="summary-card">
            <span>BMI</span>
            <strong>{bmi}</strong>
            <p>{bmiValue < 18.5 ? 'Underweight' : bmiValue < 25 ? 'Healthy range' : 'Above healthy range'}</p>
          </div>
        </div>

        <div className="plan-panel">
          <div className="card">
            <h2>Suggested meals</h2>
            <ul>
              {mealPlan.map((meal) => (
                <li key={meal}>{meal}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2>Daily target</h2>
            <p>{goal === 'lose' ? '1,600 kcal' : goal === 'gain' ? '2,300 kcal' : '1,900 kcal'}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
