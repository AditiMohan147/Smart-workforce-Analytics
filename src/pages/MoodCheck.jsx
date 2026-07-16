import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Smile, Meh, Frown, MessageSquare, Calendar, Heart, ShieldAlert } from 'lucide-react';
import './MoodCheck.css';

const MOOD_OPTIONS = [
  { id: 'great', label: 'Great', emoji: '😄', color: 'success', score: 5 },
  { id: 'good', label: 'Good', emoji: '🙂', color: 'primary', score: 4 },
  { id: 'okay', label: 'Okay', emoji: '😐', color: 'secondary', score: 3 },
  { id: 'down', label: 'Down', emoji: '😔', color: 'warning', score: 2 },
  { id: 'stressed', label: 'Stressed', emoji: '😠', color: 'danger', score: 1 }
];

const MOCK_HISTORY = [
  { id: 1, date: 'Today', moodId: 'great', note: 'Feeling productive after the successful release!' },
  { id: 2, date: 'Yesterday', moodId: 'good', note: '' },
  { id: 3, date: 'Monday', moodId: 'okay', note: 'Lots of meetings.' },
  { id: 4, date: 'Last Friday', moodId: 'down', note: 'Tired at the end of the sprint.' },
  { id: 5, date: 'Last Thursday', moodId: 'stressed', note: 'Hitting a roadblock on the API integration.' }
];

export const MoodCheck = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMood) return;
    
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => {
      alert(`Mood submitted! You're feeling ${selectedMood}.`);
      setIsSubmitted(false);
      setSelectedMood(null);
      setMoodNote('');
    }, 1000);
  };

  const getMoodOption = (id) => MOOD_OPTIONS.find(m => m.id === id);

  return (
    <div className="mood-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Daily Mood Check</h1>
        <p className="text-secondary mt-sm">Track your well-being and let us know how you're feeling today.</p>
      </div>

      <div className="mood-grid">
        <div className="mood-main-column">
          <Card className="submit-mood-card">
            <CardBody>
              <h2 className="mood-question text-center mb-lg">How are you feeling today?</h2>
              
              <form onSubmit={handleSubmit}>
                <div className="mood-selector-container mb-xl">
                  {MOOD_OPTIONS.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      className={`mood-btn ${selectedMood === mood.id ? `selected border-${mood.color}` : ''}`}
                      onClick={() => setSelectedMood(mood.id)}
                    >
                      <span className="mood-emoji">{mood.emoji}</span>
                      <span className="mood-label">{mood.label}</span>
                    </button>
                  ))}
                </div>

                {selectedMood && (
                  <div className="mood-note-section animate-fade-in mb-lg">
                    <label className="text-sm font-medium text-secondary mb-xs block">
                      Want to add a quick note? (Optional)
                    </label>
                    <textarea 
                      className="form-control mood-textarea" 
                      rows="3" 
                      placeholder="e.g., Feeling great about the new project!"
                      value={moodNote}
                      onChange={(e) => setMoodNote(e.target.value)}
                    ></textarea>
                  </div>
                )}

                <div className="text-center">
                  <button 
                    type="submit" 
                    className="btn btn-primary px-xl py-md" 
                    disabled={!selectedMood || isSubmitted}
                  >
                    {isSubmitted ? 'Submitting...' : 'Submit Daily Check-in'}
                  </button>
                </div>
              </form>
            </CardBody>
          </Card>

          {(selectedMood === 'down' || selectedMood === 'stressed') && (
            <Card className="resources-card bg-orange-light mt-lg border-warning animate-fade-in">
              <CardBody className="flex items-start gap-md">
                <ShieldAlert size={32} className="text-warning mt-xs" />
                <div>
                  <h3 className="text-lg font-bold mb-xs">We're here for you</h3>
                  <p className="text-secondary mb-md">It seems like you're having a tough day. Your well-being is our top priority. Please consider exploring our mental health resources or taking a quick break.</p>
                  <button className="btn btn-outline border-warning text-warning">
                    <Heart size={16} /> Access Support Resources
                  </button>
                </div>
              </CardBody>
            </Card>
          )}
        </div>

        <div className="mood-side-column">
          <Card className="history-card">
            <CardHeader title="Your Mood History" />
            <CardBody className="p-0">
              <div className="mood-history-list">
                {MOCK_HISTORY.map((item) => {
                  const moodInfo = getMoodOption(item.moodId);
                  return (
                    <div key={item.id} className="mood-history-item">
                      <div className={`history-emoji-wrapper bg-${moodInfo.color}-light`}>
                        {moodInfo.emoji}
                      </div>
                      <div className="history-details">
                        <div className="history-meta flex-between">
                          <h4 className="m-0 font-medium">{moodInfo.label}</h4>
                          <span className="text-xs text-tertiary flex items-center gap-xs">
                            <Calendar size={12} /> {item.date}
                          </span>
                        </div>
                        {item.note && (
                          <p className="history-note text-sm text-secondary mt-xs mb-0">
                            "{item.note}"
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
