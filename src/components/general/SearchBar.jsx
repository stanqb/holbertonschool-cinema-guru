import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './general.css';

function SearchBar({ title, setTitle }) {
  const handleInput = (event) => {
    setTitle(event.target.value);
  };

  return (
    <div className="search-bar">
      <FontAwesomeIcon icon={faMagnifyingGlass} className="search-bar-icon" />
      <input
        className="search-bar-input"
        type="text"
        placeholder="Search Movies"
        aria-label="Search Movies"
        value={title}
        onChange={handleInput}
      />
    </div>
  );
}

export default SearchBar;
