function Header({ searchTerm, onSearch, onHome, onMenu, onStats, dark, onTheme }) {
  return (
    <header className="header">
      <button className="brand" onClick={onHome}><span>✉</span> Letters</button>
      <button className="menu-button" aria-label="Mở menu" onClick={onMenu}>☰</button>
      <input type="search" value={searchTerm} onChange={(e) => onSearch(e.target.value)}
        placeholder="Tìm bài viết hoặc người dùng" aria-label="Tìm kiếm bài viết" />
      <button aria-label="Thống kê" title="Thống kê" onClick={onStats}>📊</button>
      <button aria-label="Đổi giao diện sáng tối" title="Sáng / tối" onClick={onTheme}>{dark ? '☀️' : '🌙'}</button>
    </header>
  )
}

export default Header
