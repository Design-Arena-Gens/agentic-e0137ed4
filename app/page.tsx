'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Photo {
  id: number;
  title: string;
  category: string;
  url: string;
  description: string;
}

const categories = ['همه', 'طبیعت', 'شهری', 'حیوانات', 'غذا', 'مسافرت'];

const samplePhotos: Photo[] = [
  { id: 1, title: 'منظره کوهستانی', category: 'طبیعت', url: 'https://picsum.photos/seed/mountain/800/600', description: 'منظره زیبای کوهستان در غروب' },
  { id: 2, title: 'شهر شب', category: 'شهری', url: 'https://picsum.photos/seed/city/800/600', description: 'چشم‌انداز شهر در شب' },
  { id: 3, title: 'گربه ناز', category: 'حیوانات', url: 'https://picsum.photos/seed/cat/800/600', description: 'گربه بامزه و دوست‌داشتنی' },
  { id: 4, title: 'غذای خوشمزه', category: 'غذا', url: 'https://picsum.photos/seed/food/800/600', description: 'یک وعده غذای لذیذ' },
  { id: 5, title: 'ساحل زیبا', category: 'مسافرت', url: 'https://picsum.photos/seed/beach/800/600', description: 'ساحل آرام و زیبا' },
  { id: 6, title: 'جنگل سبز', category: 'طبیعت', url: 'https://picsum.photos/seed/forest/800/600', description: 'جنگل سرسبز و دلنشین' },
  { id: 7, title: 'معماری مدرن', category: 'شهری', url: 'https://picsum.photos/seed/architecture/800/600', description: 'ساختمان مدرن و زیبا' },
  { id: 8, title: 'سگ وفادار', category: 'حیوانات', url: 'https://picsum.photos/seed/dog/800/600', description: 'سگ وفادار و مهربان' },
  { id: 9, title: 'دسر خوشمزه', category: 'غذا', url: 'https://picsum.photos/seed/dessert/800/600', description: 'دسر شیرین و خوشمزه' },
  { id: 10, title: 'برج ایفل', category: 'مسافرت', url: 'https://picsum.photos/seed/eiffel/800/600', description: 'برج ایفل پاریس' },
  { id: 11, title: 'آبشار', category: 'طبیعت', url: 'https://picsum.photos/seed/waterfall/800/600', description: 'آبشار زیبا و چشم‌نواز' },
  { id: 12, title: 'پل شهری', category: 'شهری', url: 'https://picsum.photos/seed/bridge/800/600', description: 'پل مدرن در شهر' },
];

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPhotos(samplePhotos);
      setFilteredPhotos(samplePhotos);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (selectedCategory === 'همه') {
      setFilteredPhotos(photos);
    } else {
      setFilteredPhotos(photos.filter(photo => photo.category === selectedCategory));
    }
  }, [selectedCategory, photos]);

  return (
    <div className="container">
      <header className="header">
        <h1>🖼️ گالری عکس</h1>
        <p>مجموعه‌ای از بهترین عکس‌ها</p>
      </header>

      <div className="controls">
        {categories.map(category => (
          <button
            key={category}
            className={selectedCategory === category ? 'active' : ''}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">در حال بارگذاری...</div>
      ) : (
        <div className="gallery">
          {filteredPhotos.map(photo => (
            <div
              key={photo.id}
              className="photo-card"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img src={photo.url} alt={photo.title} loading="lazy" />
              <div className="photo-info">
                <h3>{photo.title}</h3>
                <p>{photo.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPhoto && (
        <div className="modal" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedPhoto(null)}>
              ×
            </button>
            <img src={selectedPhoto.url} alt={selectedPhoto.title} />
            <div className="modal-info">
              <h2>{selectedPhoto.title}</h2>
              <p>{selectedPhoto.description}</p>
              <p style={{ marginTop: '5px', fontSize: '0.9rem', color: '#999' }}>
                دسته‌بندی: {selectedPhoto.category}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
