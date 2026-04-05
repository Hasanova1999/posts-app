import type { PostCardProps } from '../types';

// ── PostCard — tək bir post kartını göstərir ─────────────────────────────
// Props qəbul edir — heç bir state yoxdur (presentational component)
function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      {/* Post ID badge */}
      <span className="post-id">#{post.id}</span>

      {/* Başlıq — capitalize (CSS ilə) */}
      <h3 className="post-title">{post.title}</h3>

      {/* Məzmun — ilk 120 simvol göstərilir */}
      <p className="post-body">{post.body.slice(0, 120)}...</p>

      {/* Müəllif ID göstəricisi */}
      <div className="post-footer">
        <span className="post-author">👤 Müəllif #{post.userId}</span>
      </div>
    </article>
  );
}

export default PostCard;
