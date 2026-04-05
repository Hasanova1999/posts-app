import PostCard from './PostCard';
import type { PostListProps } from '../types';

// ── PostList — postların siyahısını render edir ──────────────────────────
// .map() ilə hər post üçün PostCard yaradır
// key={post.id} — React-in siyahını effektiv yeniləməsi üçün vacibdir
function PostList({ posts }: PostListProps) {
  // Heç bir post tapılmadıqda boş mesaj göstər
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📭</span>
        <p>Heç bir post tapılmadı</p>
      </div>
    );
  }

  return (
    <div className="posts-grid">
      {/* .map() — hər post-u PostCard komponentinə çevirir
          key={post.id} — unikal identifikator, index istifadə etmə! */}
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;
