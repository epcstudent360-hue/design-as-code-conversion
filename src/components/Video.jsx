import { useState } from 'react';
import { YOUTUBE_VIDEO_ID } from '../config.js';
import { track } from '../track.js';

/** The "Watch" video. Hidden until a YouTube ID is set in src/config.js.
    YouTube only loads when the visitor presses play, so the page stays fast. */
export function Video() {
  const [playing, setPlaying] = useState(false);
  const id = YOUTUBE_VIDEO_ID.trim();
  if (!id) return null;
  const vid = encodeURIComponent(id);
  return (
    <div className="vsl">
      <h2>Watch: what we uncover in your <em className="o">₹49 strategy call</em></h2>
      <div className="vsl-box">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&playsinline=1`}
            title="RevenueOne HQ video"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img src={`https://i.ytimg.com/vi/${vid}/hqdefault.jpg`} alt="" loading="lazy" />
            <button className="vsl-play" type="button" aria-label="Play video" onClick={() => { setPlaying(true); track('ViewContent'); }}>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#FF8A3D" /></svg>
            </button>
          </>
        )}
      </div>
      <p className="note">3-minute video · How we market plots, villas and commercial buildings for developers on Meta</p>
    </div>
  );
}
