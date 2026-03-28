import React from 'react'

const WhatsAppIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const MapPinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
)

const PhoneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"></path>
  </svg>
)

const ClockIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
)

const products = [
  { category: 'Pastry', name: 'Croissant Butter', description: 'French-style butter croissant with flaky layers', price: 'Rp 28.000', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80' },
  { category: 'Bread', name: 'Whole Wheat Sourdough', description: 'Artisan sourdough baked fresh every morning', price: 'Rp 32.000', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&q=80' },
  { category: 'Cake', name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center, served with cream', price: 'Rp 45.000', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80' },
  { category: 'Coffee', name: 'Cappuccino DECAFE Special', description: 'Signature cappuccino with caramel drizzle', price: 'Rp 28.000', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80' },
  { category: 'Bakery', name: 'Meat Pie', description: 'Savory beef pie with premium minced meat filling', price: 'Rp 35.000', image: 'https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd?w=600&q=80' },
  { category: 'Ice Cream', name: 'Gelato Trio', description: 'Three scoops of artisan Italian gelato', price: 'Rp 38.000', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80' },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&q=80', alt: 'DECAFE Interior' },
  { src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80', alt: 'Pastry' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80', alt: 'Coffee' },
  { src: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&q=80', alt: 'Cake' },
  { src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80', alt: 'Bread' },
]

function App() {
  const whatsappNumber = '628115984443'
  const whatsappMessage = encodeURIComponent('Halo DECAFE! Saya ingin tahu lebih lanjut tentang produk dan reservasi.')
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <a href="#" className="navbar-logo">DECAFE</a>
          <ul className="navbar-links">
            <li><a href="#about">Tentang</a></li>
            <li><a href="#products">Menu</a></li>
            <li><a href="#gallery">Galeri</a></li>
            <li><a href="#location">Lokasi</a></li>
          </ul>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{padding: '9px 22px', fontSize: '0.85rem'}}>
            <WhatsAppIcon /> Hubungi
          </a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <span className="hero-tag">☕ Resto, Pastry & Bakery</span>
          <h1>DECAFE Samarinda</h1>
          <p className="hero-subtitle">
            Tempat nongkrong favorit di Samarinda. Nikmati kopi artisan, 
            pastry segar, dan hidangan lezat setiap hari.
          </p>
          <div className="hero-buttons">
            <a href="#products" className="btn btn-primary">Lihat Menu</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon /> Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item"><h3>4.6</h3><p>Google Rating</p></div>
            <div className="stat-item"><h3>1.3K+</h3><p>Reviews</p></div>
            <div className="stat-item"><h3>50+</h3><p>Menu Items</p></div>
            <div className="stat-item"><h3>7</h3><p>Hari Terbuka</p></div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&q=80" alt="DECAFE" />
            </div>
            <div className="about-content">
              <h2>Freshly Baked, Every Day</h2>
              <p>
                DECAFE Resto, Pastry & Bakery menyajikan berbagai pilihan 
                roti segar, pastry artisan, dan kopi premium setiap hari.
              </p>
              <p>
                Dengan lebih dari 1.300 review dan rating 4.6 bintang, 
                kami menjadi pilihan utama pecinta kopi dan pastry di Samarinda.
              </p>
              <div className="about-features">
                <div className="about-feature"><div className="about-feature-icon">☕</div><span>Kopi Premium</span></div>
                <div className="about-feature"><div className="about-feature-icon">🥐</div><span>Pastry Segar</span></div>
                <div className="about-feature"><div className="about-feature-icon">🍰</div><span>Cake artisan</span></div>
                <div className="about-feature"><div className="about-feature-icon">⭐</div><span>4.6 Star Rating</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products" id="products">
        <div className="container">
          <div className="products-header">
            <h2>Menu Favorit</h2>
            <p>Pilihan pastry, roti, dan kopi terbaik kami</p>
          </div>
          <div className="products-grid">
            {products.map((item, index) => (
              <div className="product-card" key={index}>
                <div className="product-card-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="product-card-content">
                  <span className="product-card-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="product-card-footer">
                    <span className="product-card-price">{item.price}</span>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="product-card-btn">Pesan</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="container">
          <div className="gallery-header">
            <h2>Galeri</h2>
            <p>Suasana hangat di DECAFE</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div className="gallery-item" key={index}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="location" id="location">
        <div className="container">
          <div className="location-grid">
            <div className="location-info">
              <h2>Kunjungi Kami</h2>
              <p>Nikmati kopi dan pastry segar di DECAFE, tempat favorit nongkrong di Samarinda.</p>
              <div className="location-details">
                <div className="location-detail">
                  <div className="location-detail-icon"><MapPinIcon /></div>
                  <div className="location-detail-content">
                    <h4>Alamat</h4>
                    <p>Samarinda, Kalimantan Timur, Indonesia</p>
                  </div>
                </div>
                <div className="location-detail">
                  <div className="location-detail-icon"><PhoneIcon /></div>
                  <div className="location-detail-content">
                    <h4>Telepon / WhatsApp</h4>
                    <p>+62 811-5984-443</p>
                  </div>
                </div>
                <div className="location-detail">
                  <div className="location-detail-icon"><ClockIcon /></div>
                  <div className="location-detail-content">
                    <h4>Jam Operasional</h4>
                    <p>Setiap Hari: 07.00 - 22.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="location-map">
              <div style={{ textAlign: 'center', padding: '48px 32px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📍</div>
                <h3 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.3rem', color: '#fff', marginBottom: '8px' }}>Samarinda, Kalimantan Timur</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '24px', fontSize: '0.95rem' }}>DECAFE Resto, Pastry & Bakery</p>
                <a 
                  href="https://www.google.com/maps/search/DECAFE+Samarinda" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ background: '#C68642', color: '#fff', padding: '12px 24px', borderRadius: '50px', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem', display: 'inline-block' }}
                >
                  Buka di Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Hubungi DECAFE</h2>
          <p>Chat via WhatsApp untuk inquiries, reservasi, atau custom order pastry dan cake.</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="cta-whatsapp">
            <WhatsAppIcon /> Chat WhatsApp
          </a>
          <p className="cta-phone">+62 811-5984-443</p>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>DECAFE Resto, Pastry & Bakery</h3>
              <p>Tempat nongkrong favorit di Samarinda. Kopi artisan, pastry segar, dan hidangan lezat.</p>
            </div>
            <div className="footer-links">
              <h4>Menu</h4>
              <ul>
                <li><a href="#products">Pastry</a></li>
                <li><a href="#products">Bread</a></li>
                <li><a href="#products">Coffee</a></li>
                <li><a href="#products">Ice Cream</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Info</h4>
              <ul>
                <li><a href="#about">Tentang</a></li>
                <li><a href="#gallery">Galeri</a></li>
                <li><a href="#location">Lokasi</a></li>
                <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">Hubungi</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 DECAFE Resto, Pastry & Bakery Samarinda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
