import { useId } from 'react';
import './general.css';

const toOption = (option) => (
  option && typeof option === 'object'
    ? { value: option.value, label: option.label ?? option.value }
    : { value: option, label: option }
);

function SelectInput({
  label,
  options = [],
  className = '',
  value,
  setValue,
}) {
  const selectId = useId();

  const handleSelect = (event) => {
    setValue(event.target.value);
  };

  return (
    <div className={`select-group ${className}`.trim()}>
      <label className="select-label" htmlFor={selectId}>{label}</label>
      <select
        id={selectId}
        className="select-field"
        value={value}
        onChange={handleSelect}
      >
        {options.map(toOption).map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectInput;
