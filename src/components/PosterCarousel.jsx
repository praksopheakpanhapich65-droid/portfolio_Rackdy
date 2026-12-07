import React from 'react';
import '../styles/PosterCarousel.css';

const videos = [
  { src: '/images/video1.mp4', title: 'Motion poster 1' },
  { src: '/images/video2.mp4', title: 'Motion poster 2' },
  { src: '/images/video3.mp4', title: 'Motion poster 3' },
  { src: '/images/video4.mp4', title: 'Motion poster 4' },
  { src: '/images/video5.mp4', title: 'Motion poster 5' },
  
];

export default function PosterCarousel() {
  return (
    <section id="work" aria-labelledby="video-gallery-title">
      

      <div className="poster-stage poster-marquee">
        <div className="poster-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="poster-group"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {videos.map((video) => (
                <video
                  key={video.src}
                  className="poster-card"
                  src={video.src}
                  aria-label={video.title}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}