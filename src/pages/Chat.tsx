import { useState } from 'react'

const defaultResponses = [
  'Great job today! Focus on consistent breathing during your next set.',
  'Try adding a short warm-up before your legs workout to protect your joints.',
  'Balance your meals with lean protein, healthy carbs, and vegetables.',
  'If you feel stiff, a gentle stretch session will help recovery.',
]

export default function Chat() {
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState<string[]>([
    'Welcome! Ask your fitness coach for recommendations.',
  ])

  const sendMessage = () => {
    if (!message.trim()) return
    const nextResponse = defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
    setHistory((current) => [...current, `You: ${message}`, `Coach: ${nextResponse}`])
    setMessage('')
  }

  return (
    <section className="page page-chat">
      <header className="page-header">
        <div>
          <p className="eyebrow">Virtual Buddy</p>
          <h1>Chat with your AI coach</h1>
          <p className="intro">
            Ask questions, get motivation, and receive training advice instantly.
          </p>
        </div>
      </header>

      <div className="chat-panel">
        <div className="chat-history">
          {history.map((entry, index) => (
            <p key={`${entry}-${index}`} className={entry.startsWith('Coach:') ? 'coach' : 'user'}>
              {entry}
            </p>
          ))}
        </div>
        <div className="chat-input">
          <input
            type="text"
            placeholder="Ask about workouts, nutrition, or recovery"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
          />
          <button type="button" onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </section>
  )
}
