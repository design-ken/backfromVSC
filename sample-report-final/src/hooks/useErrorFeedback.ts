import { useCallback, useRef } from "react";

const ERROR_SOUND_KEY = "ken_research_error_sound_enabled";

// Simple error sound using Web Audio API
const playErrorSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 200;
    oscillator.type = "sine";
    gainNode.gain.value = 0.1;
    
    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
    oscillator.stop(audioContext.currentTime + 0.15);
  } catch {
    // Silently fail if audio isn't supported
  }
};

const triggerVibration = () => {
  if (navigator.vibrate) {
    navigator.vibrate([50, 30, 50]);
  }
};

export function useErrorFeedback() {
  const lastFeedbackTime = useRef(0);
  
  const isSoundEnabled = useCallback(() => {
    return localStorage.getItem(ERROR_SOUND_KEY) === "true";
  }, []);
  
  const setSoundEnabled = useCallback((enabled: boolean) => {
    localStorage.setItem(ERROR_SOUND_KEY, String(enabled));
  }, []);
  
  const triggerErrorFeedback = useCallback(() => {
    // Rate limit to prevent spam
    const now = Date.now();
    if (now - lastFeedbackTime.current < 500) return;
    lastFeedbackTime.current = now;
    
    // Always vibrate on mobile
    triggerVibration();
    
    // Play sound if enabled
    if (isSoundEnabled()) {
      playErrorSound();
    }
  }, [isSoundEnabled]);
  
  return {
    triggerErrorFeedback,
    isSoundEnabled,
    setSoundEnabled,
  };
}
