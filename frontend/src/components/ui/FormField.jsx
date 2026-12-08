import '../../styles/components.css';

/**
 * Visual layer for the existing lead-enquiry form's control types
 * only — text input, select, textarea — matching exactly what
 * ContactForm.jsx already has (name, email, organisation, role,
 * message). No new control types (no checkbox/radio/file — the
 * live form has none), no validation rules, no field names, no
 * submission wiring: all of that stays in ContactForm.jsx untouched
 * until Module 10 actually migrates it onto these primitives.
 */

export function Label({ htmlFor, children, className = '' }) {
  return (
    <label htmlFor={htmlFor} className={`pos-field-label ${className}`}>
      {children}
    </label>
  );
}

export function Input({ state, className = '', ...rest }) {
  const stateClass = state === 'error' ? 'pos-input--error' : state === 'success' ? 'pos-input--success' : '';
  return <input className={`pos-input ${stateClass} ${className}`} {...rest} />;
}

export function Select({ state, className = '', children, ...rest }) {
  const stateClass = state === 'error' ? 'pos-select--error' : state === 'success' ? 'pos-select--success' : '';
  return (
    <select className={`pos-select ${stateClass} ${className}`} {...rest}>
      {children}
    </select>
  );
}

export function Textarea({ state, className = '', ...rest }) {
  const stateClass = state === 'error' ? 'pos-textarea--error' : state === 'success' ? 'pos-textarea--success' : '';
  return <textarea className={`pos-textarea ${stateClass} ${className}`} {...rest} />;
}

export function FieldMessage({ state = 'error', children }) {
  return <p className={`pos-field-message pos-field-message--${state}`}>{children}</p>;
}

/** Label + control + optional message, stacked — wraps whichever control is passed as `children`. */
export function Field({ label, htmlFor, message, messageState = 'error', children, className = '' }) {
  return (
    <div className={`pos-field ${className}`}>
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {message && <FieldMessage state={messageState}>{message}</FieldMessage>}
    </div>
  );
}
