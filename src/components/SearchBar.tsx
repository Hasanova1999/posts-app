import type { SearchBarProps } from '../types';

// ── SearchBar — axtarış input-u (controlled component) ───────────────────
// value və onChange props olaraq gəlir — App.tsx-dəki state-i yeniləyir
// Bu, "Lifting State Up" pattern-dir: input öz state-ini saxlamır,
// əvəzinə App-dən aldığı value-nu göstərir və dəyişiklikləri geri bildirir.
function SearchBar({ value, onChange, placeholder = 'Post axtar...' }: SearchBarProps) {
  return (
    <div className="search-bar">
      {/* Axtarış ikonu */}
      <span className="search-icon">🔍</span>

      {/* Controlled input — value state-dən, onChange state-i yeniləyir */}
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />

      {/* Təmizlə düyməsi — yalnız input dolu olanda görsənir */}
      {value && (
        <button
          className="clear-btn"
          onClick={() => onChange('')}
          aria-label="Təmizlə"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
