import { useEffect, useState } from 'react'
import PostCard from './PostCard'

function NewsFeed({ posts, showComposer, me, onCreatePost, ...actions }) {
  const [draft, setDraft] = useState('')
  const [media, setMedia] = useState(null)
  const [showEmoji, setShowEmoji] = useState(false)

  useEffect(() => {
    console.log('NewsFeed: effect setup')
    return () => console.log('NewsFeed: effect cleanup')
  }, [])

  function pickFile(event, type) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    // Ảnh/video chỉ tồn tại trong phiên hiện tại, tải lại trang sẽ mất
    setMedia({ type, url: URL.createObjectURL(file) })
  }

  function submit(event) {
    event.preventDefault()
    if (!draft.trim() && !media) return
    onCreatePost(draft.trim(), media)
    setDraft('')
    setMedia(null)
  }

  return (
    <div className="feed">
      {showComposer && (
        <form className="panel composer" onSubmit={submit}>
          <textarea id="composer" rows="3" value={draft} onChange={(e) => setDraft(e.target.value)}
            placeholder="Bạn đang nghĩ gì?" aria-label="Nội dung bài viết" />
          {media && (
            <div>
              {media.type === 'image' ? <img src={media.url} alt="Ảnh đính kèm" /> : <video src={media.url} controls />}
              <button type="button" className="ghost" onClick={() => setMedia(null)}>Bỏ tệp</button>
            </div>
          )}
          {showEmoji && <div className="row">{['😀', '😍', '🎉', '👍', '🔥', '😢'].map((e) =>
            <button type="button" key={e} onClick={() => setDraft((d) => d + e)}>{e}</button>)}</div>}
          <div className="row">
            <label className="tool">🖼 Ảnh<input type="file" accept="image/*" onChange={(e) => pickFile(e, 'image')} /></label>
            <label className="tool">🎬 Video<input type="file" accept="video/*" onChange={(e) => pickFile(e, 'video')} /></label>
            <button type="button" className="tool" onClick={() => setShowEmoji((v) => !v)}>😊 Cảm xúc</button>
            <button className="primary push" disabled={!draft.trim() && !media}>Đăng bài</button>
          </div>
        </form>
      )}
      {posts.map((post) => <PostCard key={post.id} post={post} me={me} {...actions} />)}
      {!posts.length && <div className="panel"><strong>Chưa có bài viết nào ở đây</strong><p>Thử thích, lưu, theo dõi ai đó hoặc đổi từ khoá tìm kiếm.</p></div>}
    </div>
  )
}

export default NewsFeed
