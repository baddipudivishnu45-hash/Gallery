import { useState, useEffect, useRef } from 'react';
import { Howl } from 'howler';

const AMBIENT_MUSIC_URL = 'https://assets.mixkit.co/music/preview/mixkit-forest-lullaby-1106.mp3';

export function useAudio() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const soundRef = useRef(null);

  useEffect(() => {
    // Clean up sound on unmount
    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, []);

  const initializeAndPlay = () => {
    if (soundRef.current) {
      if (!playing) {
        soundRef.current.play();
        setPlaying(true);
      }
      return;
    }

    // Initialize Howl instance
    const sound = new Howl({
      src: [AMBIENT_MUSIC_URL],
      html5: true, // Use HTML5 Audio to allow loading across domains without CORS issues
      loop: true,
      volume: 0,
      onloaderror: (id, err) => {
        console.error('Failed to load ambient audio:', err);
      },
      onplayerror: (id, err) => {
        console.error('Audio play error, retrying on next gesture:', err);
        // Try to play again or unlock
        sound.once('unlock', () => {
          sound.play();
        });
      }
    });

    soundRef.current = sound;

    // Play and fade in
    sound.play();
    setPlaying(true);
    sound.fade(0, 0.3, 2000); // Fade in from 0 to 0.3 over 2000ms
  };

  const toggleMute = () => {
    if (!soundRef.current) return;

    const nextMuted = !muted;
    soundRef.current.mute(nextMuted);
    setMuted(nextMuted);
  };

  return {
    playing,
    muted,
    initializeAndPlay,
    toggleMute,
  };
}
