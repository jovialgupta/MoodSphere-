import React, { useState, useEffect } from 'react';
import './index.css';

const DEFAULT_MOODS = {
  happy: {
    label: 'Happy',
    emoji: '😊',
    colors: ['#FFD966', '#FFB3C1', '#7BD3FF'],
    activities: [
      'Dance 🕺 30s',
      'Send a silly emoji 😂',
      'Make a tiny snack 🥪',
    ],
    quote: 'Joy comes from little bright moments.',
  },
  calm: {
    label: 'Calm',
    emoji: '🧘',
    colors: ['#BFF0E6', '#A9E7F2', '#B8D4FF'],
    activities: ['Deep breaths 🌬️', 'Soft music 🎧', 'Draw waves ✍️'],
    quote: 'Slow breaths make gentle days.',
  },
  focused: {
    label: 'Focused',
    emoji: '🎯',
    colors: ['#CBE9FF', '#8FD4FF', '#CFF0D8'],
    activities: [
      'Write 1 goal 📝',
      'Set 15-min timer ⏱️',
      'Declutter 1 area 🧹',
    ],
    quote: 'Small steps create momentum.',
  },
  cozy: {
    label: 'Cozy',
    emoji: '🕯️',
    colors: ['#FFDACC', '#FFEFD6', '#FFF3E8'],
    activities: [
      'Make warm drink ☕',
      'Wrap in a blanket 🧣',
      'Read 1 soft line 📖',
    ],
    quote: 'Coziness comes from small comforts.',
  },
  energetic: {
    label: 'Energetic',
    emoji: '⚡',
    colors: ['#FFD26E', '#FF8AB2', '#FF6A5E'],
    activities: [
      '20 jumping jacks 🤸',
      'Dance a short tune 💃',
      'Clap a rhythm 👏',
    ],
    quote: 'Movement lights you up.',
  },
  confident: {
    label: 'Confident',
    emoji: '🚀',
    colors: ['#CFFFE4', '#8CFAD9', '#D0F3FF'],
    activities: ['Say a bold line 💬', 'Do a power pose 💪', 'Write a win 🏆'],
    quote: 'Confidence grows with small choices.',
  },
};

export default function App() {
  const [stage, setStage] = useState('splash');
  const [name, setName] = useState('');
  const [moodKey, setMoodKey] = useState('');
  const [moods, setMoods] = useState(DEFAULT_MOODS);
  const [history, setHistory] = useState([]);

  const [newMoodName, setNewMoodName] = useState('');
  const [newMoodEmoji, setNewMoodEmoji] = useState('');
  const [newMoodQuote, setNewMoodQuote] = useState('');
  const [newMoodActivity, setNewMoodActivity] = useState('');
  const [newMoodActivities, setNewMoodActivities] = useState([]);

  const mood = moods[moodKey] || null;


  useEffect(() => {
    localStorage.setItem('userMoodBoardName', name);
  }, [name]);

  useEffect(() => {
    localStorage.setItem('userMoodBoardHistory', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('userMoodBoardMoods', JSON.stringify(moods));
  }, [moods]);

  useEffect(() => {
    const savedName = localStorage.getItem('userMoodBoardName');
    if (savedName) setName(savedName);

    const savedHistory = localStorage.getItem('userMoodBoardHistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.log('Could not load history');
      }
    }

    const savedMoods = localStorage.getItem('userMoodBoardMoods');
    if (savedMoods) {
      try {
        setMoods(JSON.parse(savedMoods));
      } catch (e) {
        console.log('Could not load moods');
      }
    }
  }, []);

  function addToHistory(moodKeyToAdd) {
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newEntry = {
      emoji: moods[moodKeyToAdd].emoji,
      label: moods[moodKeyToAdd].label,
      date: today,
    };

    setHistory([newEntry, ...history]);
  }

  function addActivityToNewMood() {
    if (!newMoodActivity.trim()) {
      alert('Please enter an activity');
      return;
    }
    setNewMoodActivities([...newMoodActivities, newMoodActivity]);
    setNewMoodActivity('');
  }

  function removeActivityFromNewMood(index) {
    setNewMoodActivities(newMoodActivities.filter((_, i) => i !== index));
  }

  function createCustomMood() {
    if (!newMoodName.trim() || !newMoodEmoji.trim() || !newMoodQuote.trim()) {
      alert('Please fill in name, emoji, and quote');
      return;
    }

    if (newMoodActivities.length === 0) {
      alert('Please add at least one activity');
      return;
    }

    const moodKey = newMoodName.toLowerCase().replace(/\s+/g, '');

    const updatedMoods = {
      ...moods,
      [moodKey]: {
        label: newMoodName,
        emoji: newMoodEmoji,
        quote: newMoodQuote,
        activities: newMoodActivities,
        colors: ['#FFD966', '#FFB3C1', '#7BD3FF'], // Default colors
      },
    };

    setMoods(updatedMoods);

    setNewMoodName('');
    setNewMoodEmoji('');
    setNewMoodQuote('');
    setNewMoodActivities([]);
e
    alert('Mood created! 🎉');
    setStage('choose');
  }

  function goToChoose() {
    if (!name.trim()) {
      alert('Please enter your name');
      return;
    }
    setStage('choose');
  }

  if (stage === 'splash') {
    return (
      <div className="splash">
        <div className="splash-content">
          <h1 className="splash-title">Color Psychology Mood Board</h1>
          <p className="splash-sub">A tiny friendly place to pick a mood ✨</p>
          <button className="btn primary" onClick={() => setStage('name')}>
            Open
          </button>
        </div>

        <div className="bubbles" aria-hidden="true">
          <span className="bubble b1" />
          <span className="bubble b2" />
          <span className="bubble b3" />
          <span className="bubble b4" />
          <span className="bubble b5" />
          <span className="bubble b6" />
        </div>
      </div>
    );
  }

  // ===== NAME SCREEN =====
  if (stage === 'name') {
    return (
      <div className="screen centered">
        <h1>What's your name?</h1>
        <p className="lead">Let's personalize the mood board.</p>

        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="text-input"
        />

        <div style={{ marginTop: 12 }}>
          <button className="btn primary" onClick={goToChoose}>
            Continue
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'choose') {
    return (
      <div className="screen">
        <div className="header-row">
          <h1>Hey {name || 'friend'} — how are you feeling?</h1>
          <p className="lead">Pick a mood below — tap a card to open</p>
        </div>

        <div className="mood-grid">
          {Object.entries(moods).map(([key, m]) => (
            <div
              key={key}
              className="mood-card"
              onClick={() => {
                setMoodKey(key);
                addToHistory(key);
                setStage('dashboard');
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setMoodKey(key);
                  addToHistory(key);
                  setStage('dashboard');
                }
              }}
              title={m.label}
            >
              <div className="mood-emoji">{m.emoji}</div>
              <div className="mood-title">{m.label}</div>
              <div className="mood-quote">{m.quote}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 30, textAlign: 'center' }}>
          <button
            className="btn"
            onClick={() => setStage('createMood')}
            style={{ marginTop: 10 }}
          >
            ➕ Create Your Own Mood
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'createMood') {
    return (
      <div className="screen centered">
        <h1>Create Your Own Mood ✨</h1>
        <p className="lead">Make a mood that's uniquely you</p>

        <div style={{ maxWidth: 500, textAlign: 'left' }}>
          {/* Mood Name */}
          <div style={{ marginBottom: 15 }}>
            <label style={{ display: 'block', marginBottom: 5 }}>
              Mood Name
            </label>
            <input
              placeholder="e.g. Motivated"
              value={newMoodName}
              onChange={(e) => setNewMoodName(e.target.value)}
              className="text-input"
            />
          </div>

          {/* Emoji */}
          <div style={{ marginBottom: 15 }}>
            <label style={{ display: 'block', marginBottom: 5 }}>Emoji</label>
            <input
              placeholder="e.g. 🚀"
              value={newMoodEmoji}
              onChange={(e) => setNewMoodEmoji(e.target.value)}
              className="text-input"
            />
          </div>

          {/* Quote */}
          <div style={{ marginBottom: 15 }}>
            <label style={{ display: 'block', marginBottom: 5 }}>Quote</label>
            <input
              placeholder="e.g. Keep going, you're doing great"
              value={newMoodQuote}
              onChange={(e) => setNewMoodQuote(e.target.value)}
              className="text-input"
            />
          </div>

          {/* Activities */}
          <div style={{ marginBottom: 15 }}>
            <label style={{ display: 'block', marginBottom: 5 }}>
              Activities
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                placeholder="e.g. Build a project 💻"
                value={newMoodActivity}
                onChange={(e) => setNewMoodActivity(e.target.value)}
                className="text-input"
                style={{ flex: 1 }}
              />
              <button className="btn" onClick={addActivityToNewMood}>
                Add
              </button>
            </div>
          </div>

          {/* Activity List */}
          {newMoodActivities.length > 0 && (
            <div
              style={{
                background: '#f5f5f5',
                padding: 12,
                borderRadius: 8,
                marginBottom: 15,
              }}
            >
              {newMoodActivities.map((activity, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                    padding: 8,
                    background: 'white',
                    borderRadius: 4,
                  }}
                >
                  <span>{activity}</span>
                  <button
                    className="btn"
                    onClick={() => removeActivityFromNewMood(i)}
                    style={{ padding: '4px 8px', fontSize: '12px' }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className="btn primary"
              onClick={createCustomMood}
              style={{ flex: 1 }}
            >
              Create Mood
            </button>
            <button
              className="btn"
              onClick={() => setStage('choose')}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="dashboard">
        <div className="col">
          <div className="quote">"{mood.quote}"</div>
          <div className="meta">{mood.label} • playful palette</div>

          <h2 style={{ marginTop: 20 }}>Palette</h2>
          <div className="palette">
            {mood.colors.map((c, i) => (
              <div
                key={i}
                className="swatch"
                style={{ background: c }}
                title={c}
                onClick={() => {
                  navigator.clipboard.writeText(c);
                  alert(`Copied ${c}`);
                }}
                role="button"
              />
            ))}
          </div>

          {/* MOOD HISTORY SECTION */}
          <h2 style={{ marginTop: 20 }}>Recent Moods</h2>
          <div
            style={{
              background: '#f9f9f9',
              padding: 12,
              borderRadius: 8,
              maxHeight: 200,
              overflowY: 'auto',
            }}
          >
            {history.length === 0 ? (
              <p style={{ color: '#999', fontSize: '14px' }}>
                No mood history yet
              </p>
            ) : (
              history.slice(0, 10).map((entry, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 0',
                    borderBottom:
                      i < history.length - 1 ? '1px solid #eee' : 'none',
                    fontSize: '14px',
                  }}
                >
                  <span style={{ fontSize: '18px', marginRight: 8 }}>
                    {entry.emoji}
                  </span>
                  <strong>{entry.label}</strong> - {entry.date}
                </div>
              ))
            )}
          </div>

          <div className="controls" style={{ marginTop: 14 }}>
            <button className="btn" onClick={() => setStage('choose')}>
              Change mood
            </button>
            <button
              className="btn"
              onClick={() => {
                setStage('name');
                setName('');
                setMoodKey('');
                setHistory([]);
              }}
            >
              Restart
            </button>
          </div>
        </div>

        <div className="col col-right">
          <h2>Fun Activities to Do</h2>

          <div className="activities">
            {mood.activities.map((a, i) => (
              <div key={i} className="activity">
                {' '}
                {a}{' '}
              </div>
            ))}
          </div>

          <div className="small" style={{ marginTop: 20 }}>
            Click any color to copy it.
          </div>
        </div>
      </div>
    </div>
  );
}
