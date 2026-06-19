import { useState } from 'react';
import './Accordion.css';

/**
 * Accessible accordion item
 */
function AccordionItem({ question, answer, isOpen, onToggle, id }) {
  const panelId = `accordion-panel-${id}`;
  const headerId = `accordion-header-${id}`;

  return (
    <div className={`accordion__item ${isOpen ? 'accordion__item--open' : ''}`}>
      <h3 className="accordion__heading">
        <button
          id={headerId}
          className="accordion__trigger"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
        >
          <span>{question}</span>
          <span className="accordion__icon" aria-hidden="true">
            {isOpen ? '−' : '+'}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        className="accordion__panel"
        hidden={!isOpen}
      >
        <p className="accordion__answer">{answer}</p>
      </div>
    </div>
  );
}

/**
 * Accordion component for FAQ sections
 */
export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="accordion" role="group" aria-label="Frequently asked questions">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={openId === item.id}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
}
