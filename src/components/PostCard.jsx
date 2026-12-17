import { useState } from 'react'

function PostCard({ post, me, onLike, onComment, onBookmark, onShare, onRemove }) {
  const [showComments, setShowComments] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState('')
  const initials = post.author.split(' ').map((w) => w[0]).slice(-2).join('').toUpperCase()

  async function share() {
    try {
      await navigator.clipboard.writeText(`${post.author}: ${post.content}`)
      setStatus('Đã sao chép nội dung')
      onShare(post.id)
    } catch {
      setStatus('Trình duyệt không cho phép sao chép')
    }
  }

  return (
    <article className="panel">
      <div className="row">
        <div className="avatar" aria-hidden="true">{initials}</div>
        <div><strong>{post.author}</strong><small>{post.time}</small></div>
        <button className="push" aria-label="Tuỳ chọn bài viết" aria-expanded={showMenu} onClick={() => setShowMenu((v) => !v)}>•••</button>
      </div>
      {showMenu && <button className="ghost" onClick={() => onRemove(post.id)}>{post.author === me ? 'Xoá bài viết' : 'Ẩn bài viết'}</button>}
      <p>{post.content}</p>
      {post.media?.url?.startsWith('blob:') && (post.media.type === 'image'
        ? <img src={post.media.url} alt="Ảnh trong bài" onError={(e) => { e.target.hidden = true }} />
        : <video src={post.media.url} controls />)}
      <small>{post.likes} lượt thích, {post.comments} bình luận, {post.shares} lượt chia sẻ</small>
      <div className="row actions">
        <button className={post.isLiked ? 'liked' : ''} aria-pressed={post.isLiked} onClick={() => onLike(post.id)}>{post.isLiked ? '♥ Đã thích' : '♡ Thích'}</button>
        <button aria-expanded={showComments} onClick={() => setShowComments((v) => !v)}>💬 Bình luận</button>
        <button onClick={share}>↗ Chia sẻ</button>
        <button className={post.isBookmarked ? 'saved' : ''} aria-pressed={post.isBookmarked} onClick={() => onBookmark(post.id)}>{post.isBookmarked ? '★ Đã lưu' : '☆ Lưu'}</button>
      </div>
      {status && <small role="status">{status}</small>}
      {showComments && (
        <>
          {(post.replies || []).map((text, i) => <p className="line" key={i}><strong>{me}</strong> {text}</p>)}
          <form className="row" onSubmit={(e) => {
            e.preventDefault()
            if (!comment.trim()) return
            onComment(post.id, comment)
            setComment('')
          }}>
            <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Viết bình luận..." aria-label="Nội dung bình luận" />
            <button className="primary" disabled={!comment.trim()}>Gửi</button>
          </form>
        </>
      )}
    </article>
  )
}

export default PostCard
