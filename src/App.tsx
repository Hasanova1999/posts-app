import { useState, useEffect } from 'react';
import PostList from './components/PostList';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import type { Post } from './types';
import './App.css';

// ══════════════════════════════════════════════════════════════════════════
// App — əsas komponent
// Burada 3 vacib konsept birləşir:
//   1. useEffect — mount zamanı API-dən data çəkmək
//   2. useState  — loading, error, data, search state-ləri
//   3. Derived State — search-ə görə filter (ayrı useState lazım deyil)
// ══════════════════════════════════════════════════════════════════════════

function App() {
  // ── State-lər ──────────────────────────────────────────────────────────
  const [posts, setPosts] = useState<Post[]>([]);           // API-dən gələn postlar
  const [loading, setLoading] = useState(true);              // Yüklənir?
  const [error, setError] = useState<string | null>(null);   // Xəta mesajı
  const [search, setSearch] = useState('');                   // Axtarış mətni

  // ── useEffect — mount zamanı bir dəfə fetch et ────────────────────────
  // Dependency array [] boşdur — yalnız komponent mount olanda çağrılır
  useEffect(() => {
    // useEffect-ə birbaşa async funksiya VERMƏ!
    // İçəridə async funksiya yarat, sonra çağır
    const loadPosts = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts'
        );

        // HTTP xəta yoxlaması
        if (!res.ok) {
          throw new Error(`HTTP xəta: ${res.status}`);
        }

        // JSON-a çevir və state-i yenilə
        const data: Post[] = await res.json();
        setPosts(data);

      } catch (err) {
        // Xəta mesajını state-ə yaz
        setError(
          err instanceof Error ? err.message : 'Bilinməyən xəta baş verdi'
        );
      } finally {
        // Həmişə loading-i söndür — uğurlu və ya uğursuz
        setLoading(false);
      }
    };

    loadPosts();
  }, []); // ← boş array = bir dəfə, mount zamanı

  // ── Derived State — ayrı useState LAZIM DEYİL ─────────────────────────
  // search dəyişdikdə filteredPosts avtomatik yenidən hesablanır
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.body.toLowerCase().includes(search.toLowerCase())
  );

  // ── Şərti Render — sıra vacibdir! ────────────────────────────────────

  // 1. Loading state — spinner göstər
  if (loading) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>📰 Posts App</h1>
          <p>React Hooks Practice — useEffect + Composition</p>
        </header>
        <LoadingSpinner />
      </div>
    );
  }

  // 2. Error state — xəta mesajı + yenidən cəhd düyməsi
  if (error) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>📰 Posts App</h1>
          <p>React Hooks Practice — useEffect + Composition</p>
        </header>
        <div className="error-container">
          <span className="error-icon">❌</span>
          <p className="error-text">{error}</p>
          <button
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            🔄 Yenidən cəhd et
          </button>
        </div>
      </div>
    );
  }

  // 3. Success — data göstər
  return (
    <div className="app">
      <header className="app-header">
        <h1>📰 Posts App</h1>
        <p>React Hooks Practice — useEffect + Composition</p>
        {/* Post sayı — derived state */}
        <span className="post-count">
          {filteredPosts.length} / {posts.length} post
        </span>
      </header>

      <main className="app-main">
        {/* SearchBar — controlled component, state App-da saxlanılır */}
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Başlıq və ya məzmuna görə axtar..."
        />

        {/* PostList — composition: App data verir, PostList render edir */}
        <PostList posts={filteredPosts} />
      </main>
    </div>
  );
}

export default App;
