// ── Post — API-dən gələn data modeli ─────────────────────────────────────
export interface Post {
  id: number;       // Unikal identifikator
  userId: number;   // Müəllifin ID-si
  title: string;    // Postun başlığı
  body: string;     // Postun məzmunu
}

// ── PostCard komponenti üçün props ───────────────────────────────────────
export interface PostCardProps {
  post: Post;
}

// ── PostList komponenti üçün props ───────────────────────────────────────
export interface PostListProps {
  posts: Post[];
}

// ── SearchBar komponenti üçün props ──────────────────────────────────────
export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
