// ── LoadingSpinner — yüklənmə animasiyası ────────────────────────────────
// Side effect (fetch) zamanı istifadəçiyə göstərilir
// Heç bir props və ya state yoxdur — sadəcə vizual komponent
function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Yüklənir...</p>
    </div>
  );
}

export default LoadingSpinner;
