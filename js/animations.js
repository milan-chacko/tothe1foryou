/* ========================================
   VALENTINE'S DAY ANIMATION CONTROLLER
   ======================================== */

/* ========================================
   CUSTOMIZATION GUIDE
   ========================================
   
   ANIMATION TIMING: 
   - Edit ANIMATION_DURATIONS array below
   - Values are in milliseconds (1000 = 1 second)
   
   AUTO-PROGRESS:
   - Set AUTO_PROGRESS to true for automatic transitions
   - Set to false to require user clicks
   
   MUSIC SETTINGS:
   - Edit MUSIC_FADE_DURATION for fade effects
   - Music file path is in index.html
   
   ======================================== */

// ===== CONFIGURATION =====
const CONFIG = {
    // Auto-progress through animations (true) or wait for user interaction (false)
    AUTO_PROGRESS: true,
    
    // Duration each animation screen shows (in milliseconds)
    // Adjust these values to make animations faster or slower
    ANIMATION_DURATIONS: [
        5000,  // Animation 1: Awakening Love
        6000,  // Animation 2: Memories & Presence
        7000,  // Animation 3: Long-Distance Magic
        6000,  // Animation 4: Emotional Peak
        0      // Animation 5: Final - stays forever
    ],
    
    // Music fade duration (in milliseconds)
    MUSIC_FADE_DURATION: 2000,
    
    // Screen transition duration (should match CSS)
    SCREEN_TRANSITION_DURATION: 1500
};

// ===== STATE MANAGEMENT =====
let currentScreen = 0;
let musicPlaying = false;
let animationTimeout = null;

// ===== DOM ELEMENTS =====
const screens = document.querySelectorAll('.screen');
const musicControl = document.getElementById('musicControl');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const startButton = document.getElementById('startButton');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌹 Valentine\'s Day Experience Loaded');
    initializeApp();
});

function initializeApp() {
    // Set up event listeners
    startButton.addEventListener('click', startExperience);
    musicToggle.addEventListener('click', toggleMusic);
    
    // Preload music
    backgroundMusic.load();
    
    // Add click listeners for manual progression (if needed)
    if (!CONFIG.AUTO_PROGRESS) {
        screens.forEach((screen, index) => {
            if (index > 0 && index < screens.length - 1) {
                screen.addEventListener('click', () => nextScreen());
            }
        });
    }
}

// ===== START EXPERIENCE =====
function startExperience() {
    console.log('💖 Starting romantic journey...');
    
    // Start music with user interaction
    playMusic();
    
    // Transition to first animation
    setTimeout(() => {
        transitionToScreen(1);
    }, 500);
}

// ===== SCREEN TRANSITIONS =====
function transitionToScreen(screenIndex) {
    if (screenIndex >= screens.length) {
        return;
    }
    
    console.log(`✨ Transitioning to screen ${screenIndex}`);
    
    // Clear any existing timeout
    if (animationTimeout) {
        clearTimeout(animationTimeout);
    }
    
    // Remove active class from current screen
    screens[currentScreen].classList.remove('active');
    screens[currentScreen].classList.add('exiting');
    
    // Add active class to new screen
    setTimeout(() => {
        screens[currentScreen].classList.remove('exiting');
        screens[screenIndex].classList.add('active');
        currentScreen = screenIndex;
        
        // Trigger animations for the new screen
        triggerScreenAnimations(screenIndex);
        
        // Schedule next transition if auto-progress is enabled
        if (CONFIG.AUTO_PROGRESS && screenIndex < screens.length - 1) {
            const duration = CONFIG.ANIMATION_DURATIONS[screenIndex - 1];
            if (duration > 0) {
                animationTimeout = setTimeout(() => {
                    transitionToScreen(screenIndex + 1);
                }, duration);
            }
        }
    }, CONFIG.SCREEN_TRANSITION_DURATION);
}

function nextScreen() {
    if (currentScreen < screens.length - 1) {
        transitionToScreen(currentScreen + 1);
    }
}

// ===== SCREEN-SPECIFIC ANIMATIONS =====
function triggerScreenAnimations(screenIndex) {
    const screen = screens[screenIndex];
    
    switch(screenIndex) {
        case 1:
            animateAwakeningLove(screen);
            break;
        case 2:
            animateMemories(screen);
            break;
        case 3:
            animateLongDistance(screen);
            break;
        case 4:
            animateEmotionalPeak(screen);
            break;
        case 5:
            animateFinalGreeting(screen);
            break;
    }
}

// Animation 1: Awakening Love
function animateAwakeningLove(screen) {
    const quote = screen.querySelector('.quote');
    
    // Add subtle entrance animation
    setTimeout(() => {
        quote.style.opacity = '1';
        quote.style.transform = 'scale(1)';
    }, 500);
    
    // Optional: Add typewriter effect
    if (quote.getAttribute('data-animation') === 'typewriter') {
        // typewriterEffect(quote);
    }
}

// Animation 2: Memories & Presence
function animateMemories(screen) {
    const imageFrame = screen.querySelector('.image-frame');
    const quote = screen.querySelector('.quote');
    
    // Stagger animations
    setTimeout(() => {
        if (imageFrame) {
            imageFrame.style.opacity = '1';
            imageFrame.style.transform = 'scale(1)';
        }
    }, 300);
    
    setTimeout(() => {
        quote.style.opacity = '1';
        quote.style.transform = 'translateY(0)';
    }, 800);
}

// Animation 3: Long-Distance Magic
function animateLongDistance(screen) {
    const connectionVisual = screen.querySelector('.connection-visual');
    const quote = screen.querySelector('.quote');
    
    setTimeout(() => {
        if (connectionVisual) {
            connectionVisual.style.opacity = '1';
        }
    }, 500);
    
    setTimeout(() => {
        quote.style.opacity = '1';
    }, 1000);
}

// Animation 4: Emotional Peak
function animateEmotionalPeak(screen) {
    const heartbeat = screen.querySelector('.heartbeat-visual');
    const quote = screen.querySelector('.quote');
    
    setTimeout(() => {
        if (heartbeat) {
            heartbeat.style.opacity = '1';
        }
    }, 300);
    
    setTimeout(() => {
        quote.style.opacity = '1';
    }, 800);
}

// Animation 5: Final Greeting
function animateFinalGreeting(screen) {
    const finalMessage = screen.querySelector('.final-message');
    const title = screen.querySelector('.final-title');
    const quote = screen.querySelector('.final-quote');
    const signature = screen.querySelector('.signature');
    
    // Stagger the final message elements
    setTimeout(() => {
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 500);
    
    setTimeout(() => {
        quote.style.opacity = '1';
        quote.style.transform = 'translateY(0)';
    }, 1200);
    
    if (signature) {
        setTimeout(() => {
            signature.style.opacity = '1';
            signature.style.transform = 'translateY(0)';
        }, 2000);
    }
}

// ===== MUSIC CONTROLS =====
function playMusic() {
    const playPromise = backgroundMusic.play();
    
    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                console.log('🎵 Music playing');
                musicPlaying = true;
                updateMusicButton();
                fadeInMusic();
            })
            .catch(error => {
                console.log('Music autoplay prevented:', error);
                // User will need to click the music button
            });
    }
}

function toggleMusic() {
    if (musicPlaying) {
        pauseMusic();
    } else {
        resumeMusic();
    }
}

function pauseMusic() {
    fadeOutMusic(() => {
        backgroundMusic.pause();
        musicPlaying = false;
        updateMusicButton();
    });
}

function resumeMusic() {
    backgroundMusic.play();
    musicPlaying = true;
    updateMusicButton();
    fadeInMusic();
}

function updateMusicButton() {
    if (musicPlaying) {
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
    } else {
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
    }
}

// ===== MUSIC FADE EFFECTS =====
function fadeInMusic() {
    let volume = 0;
    const targetVolume = 1;
    const fadeSteps = 50;
    const stepDuration = CONFIG.MUSIC_FADE_DURATION / fadeSteps;
    const volumeStep = targetVolume / fadeSteps;
    
    backgroundMusic.volume = 0;
    
    const fadeInterval = setInterval(() => {
        if (volume < targetVolume) {
            volume += volumeStep;
            backgroundMusic.volume = Math.min(volume, targetVolume);
        } else {
            clearInterval(fadeInterval);
        }
    }, stepDuration);
}

function fadeOutMusic(callback) {
    let volume = backgroundMusic.volume;
    const fadeSteps = 50;
    const stepDuration = CONFIG.MUSIC_FADE_DURATION / fadeSteps;
    const volumeStep = volume / fadeSteps;
    
    const fadeInterval = setInterval(() => {
        if (volume > 0) {
            volume -= volumeStep;
            backgroundMusic.volume = Math.max(volume, 0);
        } else {
            clearInterval(fadeInterval);
            if (callback) callback();
        }
    }, stepDuration);
}

// ===== OPTIONAL: TYPEWRITER EFFECT =====
function typewriterEffect(element) {
    const text = element.textContent;
    const preserveBreaks = element.innerHTML;
    element.textContent = '';
    element.style.opacity = '1';
    
    let i = 0;
    const speed = 50; // milliseconds per character
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    // Note: This simple version doesn't preserve HTML
    // For a production version, you'd want to preserve <br> tags
    type();
}

// ===== UTILITY FUNCTIONS =====
function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// ===== DEBUGGING =====
window.valentineDebug = {
    goToScreen: (index) => {
        transitionToScreen(index);
    },
    getCurrentScreen: () => currentScreen,
    config: CONFIG
};

console.log('💝 Debug commands available: valentineDebug.goToScreen(index), valentineDebug.getCurrentScreen()');

// ===== PERFORMANCE MONITORING =====
if (window.performance && window.performance.memory) {
    setInterval(() => {
        const memory = window.performance.memory;
        if (memory.usedJSHeapSize > memory.jsHeapSizeLimit * 0.9) {
            console.warn('⚠️ High memory usage detected');
        }
    }, 10000);
}

// ===== PREVENT CONTEXT MENU (OPTIONAL) =====
// Uncomment to prevent right-click (for a cleaner experience)
/*
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});
*/

// ===== KEYBOARD SHORTCUTS (OPTIONAL) =====
document.addEventListener('keydown', (e) => {
    // Space or Right Arrow: Next screen
    if (e.code === 'Space' || e.code === 'ArrowRight') {
        e.preventDefault();
        if (!CONFIG.AUTO_PROGRESS) {
            nextScreen();
        }
    }
    
    // M: Toggle music
    if (e.code === 'KeyM') {
        toggleMusic();
    }
    
    // Number keys: Jump to screen (for testing)
    if (e.code.startsWith('Digit')) {
        const num = parseInt(e.code.replace('Digit', ''));
        if (num >= 0 && num < screens.length) {
            transitionToScreen(num);
        }
    }
});

// ===== VISIBILITY CHANGE HANDLING =====
// Pause music when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden && musicPlaying) {
        backgroundMusic.pause();
    } else if (!document.hidden && musicPlaying) {
        backgroundMusic.play();
    }
});

// ===== MOBILE OPTIMIZATION =====
// Detect if user is on mobile
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

if (isMobile) {
    console.log('📱 Mobile device detected');
    // Add mobile-specific optimizations if needed
    document.body.classList.add('mobile');
}

// ===== TOUCH SUPPORT =====
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeDistance = touchStartY - touchEndY;
    const minSwipeDistance = 50;
    
    // Swipe up to go to next screen
    if (!CONFIG.AUTO_PROGRESS && swipeDistance > minSwipeDistance) {
        nextScreen();
    }
}

// ===== ORIENTATION CHANGE =====
window.addEventListener('orientationchange', () => {
    // Re-calculate layouts if needed
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

// ===== PRELOAD OPTIMIZATION =====
// Preload next screen's resources
function preloadNextScreen(index) {
    if (index < screens.length) {
        const nextScreen = screens[index];
        const images = nextScreen.querySelectorAll('img[data-src]');
        
        images.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        });
    }
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('❌ Error occurred:', e.error);
});

backgroundMusic.addEventListener('error', (e) => {
    console.error('❌ Music error:', e);
    console.log('Please ensure your music file is placed at: assets/music/romantic-song.mp3');
});

// ===== CONSOLE ART =====
console.log(`
    ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥
    ♥                           ♥
    ♥   Happy Valentine's Day   ♥
    ♥                           ♥
    ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥
`);
