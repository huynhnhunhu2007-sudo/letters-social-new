import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import NewsFeed from './components/NewsFeed'
import { initialPosts } from './data/posts'

const ME = 'Châu Thị Huỳnh Như'
const PEOPLE = ['Trần Vĩ Khang', 'Nguyễn Ngọc Yến Linh', 'Phạm Trần Hoài Ngọc']
const NAV = [['home', '🏠', 'Dành cho bạn'], ['search', '🔍', 'Tìm kiếm'], ['messages', '💬', 'Tin nhắn'],
  ['activity', '🔔', 'Hoạt động'], ['profile', '👤', 'Trang cá nhân'], ['stats', '📊', 'Thống kê chi tiết'],
  ['following', '👥', 'Đang theo dõi'], ['saved', '🔖', 'Đã lưu'], ['liked', '❤️', 'Đã thích'], ['mine', '📝', 'Bài viết của tôi']]
const TRENDS = [['React', 'Đang thịnh hành'], ['Component', '3K bài viết'], ['State', '10K bài viết'], ['Props', '2K bài viết']]

// Lưu state vào trình duyệt để tải lại trang không mất dữ liệu
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* bộ nhớ đầy hoặc bị chặn */ }
  }, [key, value])
  return [value, setValue]
}

function App() {
  const [posts, setPosts] = useStored('ls-posts', initialPosts)
  const [follows, setFollows] = useStored('ls-follows', [])
  const [log, setLog] = useStored('ls-log', [])
  const [chats, setChats] = useStored('ls-chats', {})
  const [dark, setDark] = useStored('ls-dark', false)
  const [view, setView] = useState('home')
  const [searchTerm, setSearchTerm] = useState('')
  const [showFeed, setShowFeed] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [peer, setPeer] = useState(PEOPLE[0])
  const [message, setMessage] = useState('')
  const [allTrends, setAllTrends] = useState(false)

  useEffect(() => { document.title = `Letters Social - ${posts.length} bài viết` }, [posts.length])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  const note = (text) => setLog((l) => [{ id: Date.now() + Math.random(), text }, ...l].slice(0, 30))
  const update = (id, change) => setPosts((list) => list.map((p) => (p.id === id ? { ...p, ...change(p) } : p)))
  const go = (next) => { setView(next); setSearchTerm(''); setMenuOpen(false); setShowFeed(true); window.scrollTo(0, 0) }
  const search = (text) => { setSearchTerm(text); setView('search'); setShowFeed(true) }

  const actions = {
    onLike: (id) => update(id, (p) => ({ isLiked: !p.isLiked, likes: p.likes + (p.isLiked ? -1 : 1) })),
    onBookmark: (id) => update(id, (p) => ({ isBookmarked: !p.isBookmarked })),
    onShare: (id) => { update(id, (p) => ({ shares: p.shares + 1 })); note('Bạn đã chia sẻ một bài viết') },
    onComment: (id, text) => {
      update(id, (p) => ({ comments: p.comments + 1, replies: [...(p.replies || []), text.trim()] }))
      note(`Bạn đã bình luận: “${text.trim()}”`)
    },
    onRemove: (id) => { setPosts((list) => list.filter((p) => p.id !== id)); note('Bạn đã xoá/ẩn một bài viết') },
  }

  function createPost(content, media) {
    setPosts((list) => [{ id: Date.now(), author: ME, time: 'Vừa xong', content, media, likes: 0,
      isLiked: false, comments: 0, shares: 0, isBookmarked: false }, ...list])
    note('Bạn đã đăng một bài viết mới')
  }

  function toggleFollow(name) {
    note(follows.includes(name) ? `Bạn đã bỏ theo dõi ${name}` : `Bạn đã theo dõi ${name}`)
    setFollows((f) => (f.includes(name) ? f.filter((n) => n !== name) : [...f, name]))
  }

  function sendMessage(event) {
    event.preventDefault()
    if (!message.trim()) return
    setChats((c) => ({ ...c, [peer]: [...(c[peer] || []), message.trim()] }))
    setMessage('')
  }

  const filters = {
    following: (p) => follows.includes(p.author),
    saved: (p) => p.isBookmarked,
    liked: (p) => p.isLiked,
    mine: (p) => p.author === ME,
    profile: (p) => p.author === ME,
  }
  const keyword = searchTerm.trim().toLocaleLowerCase('vi-VN')
  const shown = posts
    .filter(filters[view] || (() => true))
    .filter((p) => `${p.author} ${p.content}`.toLocaleLowerCase('vi-VN').includes(keyword))
  const title = NAV.find(([key]) => key === view)[2]
  const sum = (key) => posts.reduce((total, p) => total + p[key], 0)

  let body
  if (view === 'messages') {
    body = (
      <div className="panel chat-panel">
        <div className="tabs">{PEOPLE.map((n) => <button key={n} className={n === peer ? 'on' : ''} onClick={() => setPeer(n)}>{n}</button>)}</div>
        <div className="chat">{(chats[peer] || []).map((m, i) => <p key={i}>{m}</p>)}
          {!chats[peer] && <small>Chưa có tin nhắn với {peer}.</small>}</div>
        <form className="row" onSubmit={sendMessage}>
          <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Nhập tin nhắn..." aria-label="Tin nhắn" />
          <button className="primary" disabled={!message.trim()}>Gửi</button>
        </form>
      </div>
    )
  } else if (view === 'activity') {
    body = (
      <div className="panel">
        {log.map((item) => <p className="line" key={item.id}>{item.text}</p>)}
        {!log.length && <p>Chưa có hoạt động. Hãy đăng bài hoặc bình luận.</p>}
        {log.length > 0 && <button className="ghost" onClick={() => setLog([])}>Xoá lịch sử</button>}
      </div>
    )
  } else if (view === 'stats') {
    body = (
      <div className="stats">
        {[['Bài viết', posts.length, 'home'], ['Lượt thích', sum('likes'), 'liked'], ['Bình luận', sum('comments'), 'activity'],
          ['Chia sẻ', sum('shares'), 'activity'], ['Đã lưu', posts.filter((p) => p.isBookmarked).length, 'saved'], ['Đang theo dõi', follows.length, 'following']]
          .map(([label, n, target]) => <button key={label} onClick={() => go(target)}><strong>{n}</strong>{label}</button>)}
      </div>
    )
  } else {
    body = <NewsFeed posts={shown} showComposer={view === 'home' || view === 'mine'} me={ME} onCreatePost={createPost} {...actions} />
  }

  return (
    <>
      <Header searchTerm={searchTerm} onSearch={search} onHome={() => go('home')} onMenu={() => setMenuOpen((o) => !o)}
        onStats={() => go('stats')} dark={dark} onTheme={() => setDark((d) => !d)} />
      <main className="page">
        <aside className={`left-sidebar${menuOpen ? ' open' : ''}`}>
          <nav aria-label="Điều hướng">
            {NAV.map(([key, icon, label]) => (
              <button key={key} className={view === key ? 'on' : ''} aria-current={view === key ? 'page' : undefined} onClick={() => go(key)}>
                <span aria-hidden="true">{icon}</span>{label}
              </button>
            ))}
          </nav>
          <button className="primary" onClick={() => { go('home'); setTimeout(() => document.getElementById('composer')?.focus()) }}>＋ Bài viết mới</button>
        </aside>

        <section className="feed-column">
          <div className="feed-heading">
            <h1>{title}</h1>
            <button className="ghost" aria-pressed={showFeed} onClick={() => setShowFeed((v) => !v)}>{showFeed ? 'Ẩn nội dung' : 'Hiện nội dung'}</button>
          </div>
          {view === 'profile' && (
            <div className="panel profile-card">
              <div className="profile-avatar">HN</div>
              <div className="profile-info">
                <strong>{ME}</strong>
                <p>@huynhnhu</p>
              </div>
              <div className="profile-stats">
                <div><strong>{shown.length}</strong><span>Bài viết</span></div>
                <div><strong>{follows.length}</strong><span>Đang theo dõi</span></div>
              </div>
            </div>
          )}
          {showFeed && body}
        </section>

        <aside className="right-sidebar">
          <section className="panel">
            <h2>Xu hướng hôm nay</h2>
            {TRENDS.slice(0, allTrends ? 4 : 2).map(([word, info]) => (
              <button className="trend" key={word} onClick={() => search(word)}><strong>{word}</strong><small>{info}</small></button>
            ))}
            <button className="ghost" onClick={() => setAllTrends((v) => !v)}>{allTrends ? 'Thu gọn' : 'Hiển thị thêm'}</button>
          </section>
          <section className="panel">
            <h2>Gợi ý kết nối</h2>
            {PEOPLE.map((name) => (
              <div className="suggestion" key={name}>
                <button className="name" onClick={() => search(name)}>{name}</button>
                <button className={follows.includes(name) ? 'ghost' : 'primary'} onClick={() => toggleFollow(name)}>
                  {follows.includes(name) ? 'Đang theo dõi' : 'Theo dõi'}
                </button>
              </div>
            ))}
          </section>
        </aside>
      </main>
      <Footer />
    </>
  )
}

export default App
