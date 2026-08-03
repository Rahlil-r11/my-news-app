'use client';

import React, { useState, useEffect } from 'react';
import { INITIAL_NEWS_DATABASE, NewsItem, Comment } from './data/newsData';

export default function Home() {
  // State Management
  const [newsList, setNewsList] = useState<NewsItem[]>(INITIAL_NEWS_DATABASE);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'berita' | 'admin' | 'bookmark'>('berita');

  // Modal State
  const [activeModalNews, setActiveModalNews] = useState<NewsItem | null>(null);
  const [commentText, setCommentText] = useState('');

  // Form Admin State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Teknologi');
  const [newSource, setNewSource] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newContent, setNewContent] = useState('');

  // Format Tanggal Hari Ini
  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentDate(today.toLocaleDateString('id-ID', options));
  }, []);

  const categories = ['Semua', 'Teknologi', 'Bisnis', 'Hiburan', 'Olahraga', 'Otomotif', 'Sains'];

  // Toggle Bookmark
  const toggleBookmark = (id: number) => {
    if (bookmarks.includes(id)) {
      setBookmarks(bookmarks.filter(bId => bId !== id));
    } else {
      setBookmarks([...bookmarks, id]);
    }
  };

  // Filter Berita
  const filteredNews = newsList.filter(news => {
    const matchesTab = activeTab === 'bookmark' ? bookmarks.includes(news.id) : true;
    const matchesCategory = selectedCategory === 'Semua' || news.category === selectedCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          news.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          news.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesCategory && matchesSearch;
  });

  // Handle Like
  const handleLike = (id: number) => {
    setNewsList(prev => prev.map(item => item.id === id ? { ...item, likes: item.likes + 1 } : item));
    if (activeModalNews && activeModalNews.id === id) {
      setActiveModalNews(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  // Open News Detail
  const handleOpenNews = (news: NewsItem) => {
    const updated = { ...news, views: news.views + 1 };
    setActiveModalNews(updated);
    setNewsList(prev => prev.map(item => item.id === news.id ? updated : item));
  };

  // Add Comment
  const handleAddComment = (newsId: number) => {
    if (!commentText.trim()) return;
    const newComm: Comment = {
      id: Date.now().toString(),
      user: 'Pengunjung Rahlil News',
      avatar: `https://i.pravatar.cc/100?img=${Math.floor(Math.random() * 50)}`,
      text: commentText.trim(),
      date: 'Baru saja'
    };

    setNewsList(prev => prev.map(item => {
      if (item.id === newsId) {
        return { ...item, comments: [newComm, ...item.comments] };
      }
      return item;
    }));

    if (activeModalNews && activeModalNews.id === newsId) {
      setActiveModalNews(prev => prev ? { ...prev, comments: [newComm, ...prev.comments] } : null);
    }

    setCommentText('');
  };

  // Admin Add News
  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newContent) {
      alert('Tolong isi semua kolom!');
      return;
    }

    const createdNews: NewsItem = {
      id: Date.now(),
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      category: newCategory,
      source: newSource || 'Rahlil Press',
      time: 'Baru Saja Dipublikasi',
      image: newImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
      description: newDesc,
      fullContent: newContent.split('\n'),
      author: {
        name: 'Rahlil Admin',
        role: 'Chief Editor',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80'
      },
      views: 1,
      likes: 0,
      isLive: true,
      comments: [],
      tags: ['Berita Baru', newCategory]
    };

    setNewsList([createdNews, ...newsList]);
    alert('🎉 Berita Berhasil Diterbitkan!');
    setNewTitle('');
    setNewDesc('');
    setNewContent('');
    setNewImage('');
    setActiveTab('berita');
  };

  return (
    <div style={{ backgroundColor: '#060913', color: '#f1f5f9', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* NAVBAR MAIN */}
      <header style={{ borderBottom: '1px solid #1e293b', backgroundColor: '#0b0f1d', padding: '16px 24px', sticky: 'top', top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'linear-gradient(135deg, #f43f5e, #8b5cf6)', padding: '10px 14px', borderRadius: '12px', fontWeight: 'bold', fontSize: '18px' }}>📰</div>
            <div>
              <h1 style={{ margin: 0, fontSize: '22px', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>
                AETHER<span style={{ color: '#f43f5e' }}>NEWS</span>
              </h1>
              <span style={{ fontSize: '10px', color: '#f43f5e', fontWeight: 'bold' }}>🔴 PLATFORM BERITA ENTERPRISE</span>
            </div>
          </div>

          {/* NAVIGATION TABS */}
          <div style={{ display: 'flex', gap: '8px', backgroundColor: '#1e293b', padding: '4px', borderRadius: '12px' }}>
            <button 
              onClick={() => setActiveTab('berita')}
              style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', backgroundColor: activeTab === 'berita' ? '#f43f5e' : 'transparent', color: '#fff' }}
            >
              🌐 Berita Utama
            </button>
            <button 
              onClick={() => setActiveTab('bookmark')}
              style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', backgroundColor: activeTab === 'bookmark' ? '#f43f5e' : 'transparent', color: '#fff' }}
            >
              📌 Bookmark ({bookmarks.length})
            </button>
            <button 
              onClick={() => setActiveTab('admin')}
              style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', backgroundColor: activeTab === 'admin' ? '#8b5cf6' : 'transparent', color: '#fff' }}
            >
              ⚡ Panel Admin
            </button>
          </div>

          {/* SEARCH INPUT */}
          <input 
            type="text" 
            placeholder="🔍 Cari kata kunci / tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '10px 18px', borderRadius: '20px', fontSize: '13px', outline: 'none', width: '220px' }}
          />
        </div>
      </header>

      {/* BODY CONTENT */}
      <main style={{ maxWidth: '1200px', margin: '28px auto', padding: '0 20px' }}>
        
        {/* VIEW TAB BERITA / BOOKMARK */}
        {(activeTab === 'berita' || activeTab === 'bookmark') && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '800' }}>
                  {activeTab === 'bookmark' ? '📌 Berita Tersimpan Kamu' : 'Update Berita Terkini ✨'}
                </h2>
                <p style={{ margin: '4px 0 0 0', color: '#f43f5e', fontSize: '13px', fontWeight: 'bold' }}>
                  📅 {currentDate}
                </p>
              </div>

              {/* CATEGORY FILTER */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '16px',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      fontSize: '12px',
                      backgroundColor: selectedCategory === cat ? '#f43f5e' : '#1e293b',
                      color: selectedCategory === cat ? '#fff' : '#94a3b8'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* NEWS GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {filteredNews.map(news => {
                const isBookmarked = bookmarks.includes(news.id);
                return (
                  <div key={news.id} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ position: 'relative', width: '100%', height: '170px' }}>
                        <img src={news.image} alt={news.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px' }}>
                          {news.isLive && <span style={{ backgroundColor: '#e11d48', color: '#fff', fontSize: '9px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '10px' }}>LIVE</span>}
                          <span style={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', color: '#fff', fontSize: '9px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '10px' }}>{news.category}</span>
                        </div>

                        {/* BOOKMARK BUTTON */}
                        <button 
                          onClick={() => toggleBookmark(news.id)}
                          style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: isBookmarked ? '#f43f5e' : 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', padding: '6px 10px', borderRadius: '50%', cursor: 'pointer' }}
                        >
                          📌
                        </button>
                      </div>

                      <div style={{ padding: '18px' }}>
                        <div style={{ fontSize: '11px', color: '#f43f5e', fontWeight: 'bold', marginBottom: '6px' }}>
                          {news.source} • <span style={{ color: '#64748b' }}>👁️ {news.views}</span>
                        </div>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', lineHeight: '1.4', color: '#fff', fontWeight: 'bold' }}>
                          {news.title}
                        </h3>
                        <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8', lineHeight: '1.5' }}>
                          {news.description}
                        </p>
                      </div>
                    </div>

                    <div style={{ padding: '12px 18px', borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <button onClick={() => handleLike(news.id)} style={{ background: 'none', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                        ❤️ {news.likes}
                      </button>
                      <button onClick={() => handleOpenNews(news)} style={{ background: 'none', border: 'none', color: '#f43f5e', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>
                        Baca Selengkapnya →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* VIEW TAB ADMIN PANEL */}
        {activeTab === 'admin' && (
          <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '20px', padding: '32px', maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ margin: '0 0 8px 0', color: '#8b5cf6' }}>⚡ Panel Redaksi Rahlil News</h2>
            <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '24px' }}>Tambah berita baru secara real-time ke dalam sistem aplikasi.</p>

            <form onSubmit={handleCreateNews} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Judul Berita</label>
                <input type="text" placeholder="Masukkan judul..." value={newTitle} onChange={e => setNewTitle(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Kategori</label>
                  <select value={newCategory} onChange={e => setNewCategory(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }}>
                    {categories.filter(c => c !== 'Semua').map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Sumber Media</label>
                  <input type="text" placeholder="Contoh: Rahlil Times" value={newSource} onChange={e => setNewSource(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>URL Gambar (Unsplash/Link Gambar)</label>
                <input type="text" placeholder="https://..." value={newImage} onChange={e => setNewImage(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }} />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Deskripsi Singkat</label>
                <input type="text" placeholder="Ringkasan berita..." value={newDesc} onChange={e => setNewDesc(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }} />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Isi Berita Lengkap (Gunakan Enter untuk paragraf baru)</label>
                <textarea rows={5} placeholder="Tulis artikel berita..." value={newContent} onChange={e => setNewContent(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }} />
              </div>

              <button type="submit" style={{ backgroundColor: '#8b5cf6', color: '#fff', padding: '12px', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
                🚀 Terbitkan Berita Sekarang
              </button>
            </form>
          </div>
        )}

      </main>

      {/* MODAL ARTICLE FULL CONTENT */}
      {activeModalNews && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100, padding: '20px' }}>
          <div style={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '20px', maxWidth: '750px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '32px', position: 'relative' }}>
            
            <button onClick={() => setActiveModalNews(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: '#1e293b', border: 'none', color: '#fff', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', fontWeight: 'bold' }}>✕</button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{ backgroundColor: '#f43f5e', color: '#fff', fontSize: '10px', fontWeight: 'bold', padding: '4px 10px', borderRadius: '12px' }}>{activeModalNews.category}</span>
              <span style={{ color: '#64748b', fontSize: '12px' }}>👁️ {activeModalNews.views} Pembaca</span>
            </div>

            <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', lineHeight: '1.3' }}>{activeModalNews.title}</h2>

            {/* AUTHOR PROFILE */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', backgroundColor: '#1e293b', padding: '12px 16px', borderRadius: '12px' }}>
              <img src={activeModalNews.author.avatar} alt="Author" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '13px' }}>{activeModalNews.author.name}</div>
                <div style={{ fontSize: '11px', color: '#94a3b8' }}>{activeModalNews.author.role} • {activeModalNews.source}</div>
              </div>
            </div>

            <img src={activeModalNews.image} alt={activeModalNews.title} style={{ width: '100%', maxHeight: '350px', objectFit: 'cover', borderRadius: '12px', marginBottom: '24px' }} />

            {/* FULL PARAGRAPHS */}
            <div style={{ fontSize: '15px', lineHeight: '1.8', color: '#cbd5e1', marginBottom: '24px' }}>
              {activeModalNews.fullContent.map((p, i) => (
                <p key={i} style={{ marginBottom: '16px' }}>{p}</p>
              ))}
            </div>

            {/* TAGS */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
              {activeModalNews.tags.map(t => <span key={t} style={{ backgroundColor: '#1e293b', color: '#8b5cf6', fontSize: '11px', padding: '4px 10px', borderRadius: '8px', fontWeight: 'bold' }}>#{t}</span>)}
            </div>

            <hr style={{ borderColor: '#1e293b', margin: '24px 0' }} />

            {/* COMMENTS SECTION */}
            <h3 style={{ margin: '0 0 16px 0' }}>💬 Diskusi Pembaca ({activeModalNews.comments.length})</h3>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <input 
                type="text" 
                placeholder="Tulis pendapat kamu..." 
                value={commentText} 
                onChange={e => setCommentText(e.target.value)} 
                style={{ flex: 1, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '10px 14px', borderRadius: '10px', outline: 'none' }} 
              />
              <button onClick={() => handleAddComment(activeModalNews.id)} style={{ backgroundColor: '#f43f5e', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>Kirim</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeModalNews.comments.map(c => (
                <div key={c.id} style={{ backgroundColor: '#1e293b', padding: '12px 16px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <img src={c.avatar} alt="User" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#f43f5e' }}>{c.user} <span style={{ color: '#64748b', fontWeight: 'normal', fontSize: '10px' }}>• {c.date}</span></div>
                    <div style={{ fontSize: '13px', marginTop: '4px', color: '#e2e8f0' }}>{c.text}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* FOOTER WATERMARK */}
      <footer style={{ borderTop: '1px solid #1e293b', backgroundColor: '#0b0f1d', padding: '24px', textAlign: 'center', marginTop: '60px' }}>
        <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8', fontWeight: 'bold' }}>
          © {new Date().getFullYear()} Aether News Enterprise — Dibuat dengan 💖 oleh <span style={{ color: '#f43f5e', textDecoration: 'underline' }}>Rahlil</span>
        </p>
      </footer>

    </div>
  );
}