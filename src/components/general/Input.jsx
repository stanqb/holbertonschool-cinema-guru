import { useId } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './general.css';

function Input({
  label,
  type = 'text',
  className = '',
  value,
  setValue,
  icon,
  inputAttributes = {},
}) {
  const inputId = useId();

  const handleInput = (event) => {
    setValue(event.target.value);
  };

  return (
    <div className={`input-group ${className}`.trim()}>
      <label className="input-label" htmlFor={inputId}>
        {icon && <FontAwesomeIcon icon={icon} className="input-icon" />}
        {label}
      </label>
      <input
        id={inputId}
        className="input-field"
        type={type}
        value={value}
        onChange={handleInput}
        {...inputAttributes}
      />
    </div>
  );
}

export default Input;
