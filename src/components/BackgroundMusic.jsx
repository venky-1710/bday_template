import { useEffect, useRef, useState } from 'react';
import './BackgroundMusic.css';
// import song from './bday_song.mp3';

const BackgroundMusic = () => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [audioReady, setAudioReady] = useState(false);

    // Create audio element on mount
    useEffect(() => {
        const audio = new Audio('./bday_song.mp3'); 
        // Using a working audio URL
        // audio.src = ;
        audio.loop = true;
        audio.preload = 'auto';
        audioRef.current = audio;

        audio.addEventListener('canplaythrough', () => {
            setAudioReady(true);
        });

        return () => {
            audio.pause();
            audio.src = '';
        };
    }, []);

    // Handle scroll volume
    useEffect(() => {
        const handleScroll = () => {
            const audio = audioRef.current;
            if (!audio || !isPlaying) return;

            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const fadeDistance = windowHeight * 1.5;
            const volume = Math.max(0, 1 - (scrollY / fadeDistance));

            audio.volume = volume;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isPlaying]);

    const toggleMusic = () => {
        const audio = audioRef.current;
        if (!audio) return;

        setHasInteracted(true);

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            // Calculate current volume based on scroll
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const fadeDistance = windowHeight * 1.5;
            const volume = Math.max(0, 1 - (scrollY / fadeDistance));

            audio.volume = volume;
            audio.play()
                .then(() => setIsPlaying(true))
                .catch(err => console.log('Play error:', err));
        }
    };

    return (
        <button
            className={`music-toggle ${isPlaying ? 'playing' : ''}`}
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            title={isPlaying ? 'Pause music' : 'Play music'}
        >
            {isPlaying ? '🔊' : '🔇'}
            {!hasInteracted && <span className="music-hint">Play Music</span>}
        </button>
    );
};

export default BackgroundMusic;
