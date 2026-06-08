import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import './Interview.css';

const questions = [
  {
    id: 1,
    category: 'React',
    question: 'What is the Virtual DOM in React?',
    answer: 'The Virtual DOM is a lightweight copy of the actual DOM in memory. React uses it to improve performance by calculating the most efficient way to update the real DOM. When state changes, React updates the Virtual DOM, compares it with the previous version (diffing), and then applies only the necessary changes to the real DOM (reconciliation).'
  },
  {
    id: 2,
    category: 'JavaScript',
    question: 'Explain closures in JavaScript.',
    answer: 'A closure is a feature in JavaScript where an inner function has access to the outer (enclosing) function\'s variables, even after the outer function has finished executing. Closures are often used for data privacy and function factories.'
  },
  {
    id: 3,
    category: 'General',
    question: 'How do you handle state management in large React applications?',
    answer: 'For large applications, state management can be handled using tools like Redux, Zustand, Context API, or Recoil. The choice depends on the complexity of the state. Redux is great for complex, heavily shared state, while Context API is suitable for simpler global state (like themes or auth).'
  },
  {
    id: 4,
    category: 'CSS',
    question: 'What is the difference between Flexbox and CSS Grid?',
    answer: 'Flexbox is designed for one-dimensional layouts (either a row or a column), making it great for aligning items in a single direction. CSS Grid is designed for two-dimensional layouts (both rows and columns simultaneously), making it ideal for complex, page-level layouts.'
  }
];

const Interview = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleQuestion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="interview-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Interview <span className="text-gradient">Q&A</span></h1>
        <p className="page-subtitle">Master your next interview with these frequently asked questions.</p>
      </div>

      <div className="qa-list">
        {questions.map((q) => (
          <div 
            key={q.id} 
            className={`glass-card qa-card ${activeId === q.id ? 'active' : ''}`}
            onClick={() => toggleQuestion(q.id)}
          >
            <div className="qa-header">
              <div className="qa-title-wrapper">
                <span className="qa-category">{q.category}</span>
                <h3 className="qa-question">{q.question}</h3>
              </div>
              <button className="toggle-btn">
                {activeId === q.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>
            
            {activeId === q.id && (
              <div className="qa-answer animate-fade-in">
                <div className="answer-content">
                  <MessageCircle size={20} className="text-primary answer-icon" />
                  <p>{q.answer}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Interview;
