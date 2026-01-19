import { AudioResumer } from '../../dist/index.js';

// Create AudioContext
const audioContext = new AudioContext();

// Enable automatic AudioContext management
// This will handle autoplay policy and page visibility
AudioResumer.create(audioContext);

// UI elements
const stateEl = document.getElementById('state');
const visibilityEl = document.getElementById('visibility');
const playBtn = document.getElementById('play');
const stopBtn = document.getElementById('stop');

let oscillator = null;

// Update state display
function updateState() {
  stateEl.textContent = audioContext.state;
  visibilityEl.textContent = document.hidden ? 'hidden' : 'visible';
}

// Update state every 100ms
setInterval(updateState, 100);
updateState();

// Play a simple tone
playBtn.addEventListener('click', () => {
  if (oscillator) {
    oscillator.stop();
  }

  oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 440; // A4 note
  gainNode.gain.value = 0.1;
  
  oscillator.start();
  updateState();
});

// Stop the tone
stopBtn.addEventListener('click', () => {
  if (oscillator) {
    oscillator.stop();
    oscillator = null;
  }
  updateState();
});

// Log visibility changes
document.addEventListener('visibilitychange', () => {
  console.log('Visibility changed:', document.hidden ? 'hidden' : 'visible');
  updateState();
});

console.log('AudioContext created. State:', audioContext.state);
console.log('Try switching tabs to see AudioContext suspend/resume automatically.');
