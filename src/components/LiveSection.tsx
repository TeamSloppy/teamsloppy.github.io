import { useRef, useState } from 'react'
import { macDownloadUrl } from '../downloads'

const film = '/promo/sloppy-live.mp4'

export function LiveSection() {
  const video = useRef<HTMLVideoElement>(null)
  const [player, setPlayer] = useState<'poster' | 'controls' | 'error'>('poster')

  function playDemo() {
    const element = video.current
    if (!element) return
    setPlayer('controls')
    element.play().catch((error) => {
      if (error.name !== 'AbortError') setPlayer('error')
    })
    element.focus()
  }

  return (
    <section id="live" className="refresh-container live" aria-labelledby="live-title">
      <div className="live-copy">
        <span className="live-label">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 9v4M7 5v12M11 2v18M15 7v8M19 9v4" />
          </svg>
          Voice control for Mac
        </span>
        <h2 id="live-title">Sloppy Live</h2>
        <p>Ask your agent to change the showtime on a poster. Then say “The ticket too.” Live follows along as you work across apps.</p>
        <a className="refresh-button live-download" href={macDownloadUrl}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
          </svg>
          Download for Mac
        </a>
        <small>Included in Sloppy · macOS 26+</small>
      </div>
      <div className="live-film">
        <video
          ref={video}
          aria-label="Eight PM — Sloppy Live animated demo"
          src={film}
          poster="/promo/sloppy-live.jpg"
          preload="none"
          playsInline
          controls={player === 'controls'}
          tabIndex={player === 'controls' ? 0 : -1}
          onError={() => setPlayer('error')}
        >
          <track kind="captions" src="/promo/sloppy-live.en.vtt" srcLang="en" label="English" />
        </video>
        {player === 'poster' && (
          <button type="button" className="live-play" onClick={playDemo} aria-label="Play Sloppy Live demo, 24 seconds">
            <span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M2 2a1 1 0 0 1 1.5-.86l9 5a1 1 0 0 1 0 1.72l-9 5A1 1 0 0 1 2 12Z" />
              </svg>
              Watch demo <time dateTime="PT24S">0:24</time>
            </span>
          </button>
        )}
        {player === 'error' && <a className="live-play" href={film}><span>Open video</span></a>}
      </div>
    </section>
  )
}
