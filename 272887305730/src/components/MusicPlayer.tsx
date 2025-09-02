import { useState, useRef, useEffect } from 'react';

interface MusicPlayerProps {
  audioUrl: string;
  isPlaying: boolean;
  onPlayPause: () => void;
}

export default function MusicPlayer({ audioUrl, isPlaying, onPlayPause }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  
  // Create audio element when component mounts
  useEffect(() => {
    audioRef.current = new Audio(audioUrl);
    
    // Set up event listeners
    const audio = audioRef.current;
    
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    
    // Cleanup function
    return () => {
      if (audio) {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('ended', handleEnded);
        audio.pause();
      }
    };
  }, [audioUrl]);
  
  // Control playback when isPlaying changes
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error('播放失败:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);
  
  // Handle time update
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration || 0;
      
      setCurrentTime(current);
      setProgress((current / total) * 100);
    }
  };
  
  // Handle loaded metadata
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
    }
  };
  
  // Handle audio ended
  const handleEnded = () => {
    setCurrentTime(0);
    setProgress(0);
    onPlayPause(); // Toggle play state
  };
  
  // Format time in seconds to MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Handle progress bar click
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      const newTime = pos * duration;
      
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      setProgress(pos * 100);
    }
  };
  
  return (
    <div className="w-full">
      {/* Progress bar */}
      <div 
        className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full mb-2 cursor-pointer group relative"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-150"
          style={{ width: `${progress}%` }}
        ></div>
        <div 
          className="w-3 h-3 bg-white rounded-full absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
          style={{ left: `${progress}%`, transform: 'translate(-50%, -50%)' }}
        ></div>
      </div>
      
      {/* Time display and controls */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formatTime(currentTime)}
        </span>
        
        <div className="flex items-center gap-4">
          <button className="text-gray-500 hover:text-purple-500 transition-colors">
            <i className="fa-solid fa-step-backward"></i>
          </button>
          
          <button 
            onClick={onPlayPause}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 shadow-md"
          >
            {isPlaying ? (
              <i className="fa-solid fa-pause"></i>
            ) : (
              <i className="fa-solid fa-play"></i>
            )}
          </button>
          
          <button className="text-gray-500 hover:text-purple-500 transition-colors">
            <i className="fa-solid fa-step-forward"></i>
          </button>
        </div>
        
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {duration ? formatTime(duration) : '00:00'}
        </span>
      </div>
    </div>
  );
}