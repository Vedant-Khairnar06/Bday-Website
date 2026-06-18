// ==========================================
// WAIT FOR DOM TO LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. BACKGROUND MUSIC (auto‑play attempt)
    // ==========================================
    const bgAudio = document.getElementById('bgMusic');
    if (bgAudio) {
        const playBg = () => {
            bgAudio.play().catch(err => console.log('BG audio:', err));
            document.removeEventListener('click', playBg);
            document.removeEventListener('touchstart', playBg);
        };
        bgAudio.play().catch(() => {
            document.addEventListener('click', playBg);
            document.addEventListener('touchstart', playBg);
        });
    }

    // ==========================================
    // 2. FLOATING FLOWERS + CATS
    // ==========================================
    const container = document.getElementById('floating-elements');
    if (container) {
        const items = ['🌸', '🌸', '🌸', '🌺', '🐱', '🐱', '🐾', '✨', '💙'];

        function createFloatingItem() {
            const el = document.createElement('div');
            el.classList.add('floating-item');
            el.innerHTML = items[Math.floor(Math.random() * items.length)];
            el.style.left = Math.random() * 100 + 'vw';
            el.style.fontSize = (20 + Math.random() * 25) + 'px';
            el.style.animationDuration = (8 + Math.random() * 10) + 's';
            container.appendChild(el);
            setTimeout(() => el.remove(), 18000);
        }

        for (let i = 0; i < 20; i++) {
            setTimeout(createFloatingItem, i * 300);
        }
        setInterval(createFloatingItem, 1000);
    }

    // ==========================================
// CAKE SURPRISE – Full Screen
// ==========================================

const surpriseBtn = document.getElementById('surpriseButton');
const cakeContainer = document.getElementById('cakeContainer');
const cake = document.getElementById('cake');
const cakeCloseBtn = document.getElementById('cakeCloseBtn');
let cakeCut = false;

if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
        surpriseBtn.style.display = 'none';
        cakeContainer.style.display = 'flex';   // 'flex' because we use flex to center
        cakeContainer.scrollIntoView({ behavior: 'smooth' });
    });
}

if (cakeCloseBtn) {
    cakeCloseBtn.addEventListener('click', () => {
        cakeContainer.style.display = 'none';
        surpriseBtn.style.display = 'inline-block';
    });
}

// Click outside the cake to close (optional)
if (cakeContainer) {
    cakeContainer.addEventListener('click', (e) => {
        if (e.target === cakeContainer) {
            cakeContainer.style.display = 'none';
            surpriseBtn.style.display = 'inline-block';
        }
    });
}

// Cake cut interaction
if (cake) {
    cake.addEventListener('mousedown', () => { cakeCut = true; });

    cake.addEventListener('mouseup', () => {
        if (!cakeCut) return;
        cake.classList.add('cake-cut');

        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 400,
                spread: 180,
                origin: { y: 0.6 },
                colors: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1']
            });
            // Second burst for more impact
            setTimeout(() => {
                confetti({
                    particleCount: 200,
                    spread: 120,
                    origin: { y: 0.3 },
                    colors: ['#fbbf24', '#f472b6', '#38bdf8']
                });
            }, 400);
        }

        setTimeout(() => {
            alert(
                '🎉 HAPPY BIRTHDAY CELLA ❤️\n\n' +
                'Even though we are miles apart,\n' +
                "you've become one of my favorite\n" +
                'people to talk to.\n\n' +
                'Thank you for all the laughs,\n' +
                'memories and wonderful moments.\n\n' +
                'I hope your birthday is as\n' +
                'beautiful as you are.\n\n' +
                'Enjoy your special day 🌸🐱💙'
            );
        }, 800);

        cakeCut = false;
    });

    cake.addEventListener('mouseleave', () => { cakeCut = false; });
}

    // ==========================================
    // 4. MUSIC PLAYER (with Simulation Mode)
    // ==========================================

    const playlist = [
        { title: 'Perfect', artist: 'Ed Sheeran', src: 'music/perfect.mp3', color: '#fbbf24', rgb: '251,191,36' },
        { title: 'Remaja', artist: 'Hivi!', src: 'music/remaja.mp3', color: '#38bdf8', rgb: '56,189,248' },
        { title: 'Until I Found You', artist: 'Stephen Sanchez', src: 'music/until_i_found_you.mp3', color: '#f472b6', rgb: '244,114,182' }
    ];

    // DOM refs
    const playerAudio = new Audio();
    let currentIndex = 0;
    let isPlaying = false;
    let hasAudioError = false;
    let simInterval = null;

    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const currentTimeDisplay = document.getElementById('currentTime');
    const totalDurationDisplay = document.getElementById('totalDuration');
    const npTitle = document.getElementById('npTitle');
    const npArtist = document.getElementById('npArtist');
    const vinylRecord = document.getElementById('vinylRecord');
    const trackItems = document.querySelectorAll('.track-item');
    const trackPlayBtns = document.querySelectorAll('.track-play-btn');
    const missingBanner = document.getElementById('missingFilesBanner');

    // Helpers
    function formatTime(seconds) {
        if (isNaN(seconds) || !isFinite(seconds) || seconds < 0) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    function updateTrackButtons() {
        trackPlayBtns.forEach((btn, i) => {
            if (i === currentIndex && isPlaying) {
                btn.textContent = '⏸';
                btn.classList.add('playing');
            } else {
                btn.textContent = '▶';
                btn.classList.remove('playing');
            }
        });
    }

    function setTrackColor(index) {
        const song = playlist[index];
        trackItems.forEach((item, i) => {
            if (i === index) {
                item.style.setProperty('--track-color', song.color);
                item.style.setProperty('--track-color-rgb', song.rgb);
                item.classList.add('active');
            } else {
                item.style.setProperty('--track-color', '#fbbf24');
                item.style.setProperty('--track-color-rgb', '251,191,36');
                item.classList.remove('active');
            }
        });
        npTitle.style.color = song.color;
        const center = document.querySelector('.vinyl-center');
        if (center) center.style.background = `radial-gradient(circle, ${song.color}, #f59e0b)`;
    }

    function stopSimulation() {
        if (simInterval) {
            clearInterval(simInterval);
            simInterval = null;
        }
    }

    function startSimulation() {
        stopSimulation();
        let simTime = 0;
        const duration = 240; // 4 min sim
        simInterval = setInterval(() => {
            if (!isPlaying) return;
            simTime += 0.3;
            if (simTime > duration) {
                simTime = 0;
                // Auto-advance
                const newIndex = (currentIndex + 1) % playlist.length;
                loadSong(newIndex, true);
                return;
            }
            const progress = (simTime / duration) * 100;
            progressBar.value = progress;
            currentTimeDisplay.textContent = formatTime(simTime);
        }, 300);
    }

    function loadSong(index, autoPlay = false) {
        const song = playlist[index];
        playerAudio.src = song.src;
        npTitle.textContent = song.title;
        npArtist.textContent = song.artist;
        currentIndex = index;

        setTrackColor(index);
        progressBar.value = 0;
        currentTimeDisplay.textContent = '0:00';
        totalDurationDisplay.textContent = '0:00';
        stopSimulation();

        if (autoPlay) {
            isPlaying = true;
            playPauseBtn.textContent = '⏸';
            if (vinylRecord) vinylRecord.classList.add('spinning');
            updateTrackButtons();

            playerAudio.play()
                .then(() => {
                    hasAudioError = false;
                    if (missingBanner) missingBanner.style.display = 'none';
                    // Real audio will drive timeupdate
                })
                .catch((err) => {
                    console.log('Audio error (expected if files missing):', err);
                    hasAudioError = true;
                    if (missingBanner) missingBanner.style.display = 'block';
                    // Start simulation so UI moves
                    startSimulation();
                });
        } else {
            isPlaying = false;
            playPauseBtn.textContent = '▶';
            if (vinylRecord) vinylRecord.classList.remove('spinning');
            updateTrackButtons();
            stopSimulation();
        }
    }

    function togglePlay() {
        if (!playerAudio.src || playerAudio.src === window.location.href) {
            loadSong(currentIndex, true);
            return;
        }

        if (isPlaying) {
            playerAudio.pause();
            isPlaying = false;
            playPauseBtn.textContent = '▶';
            if (vinylRecord) vinylRecord.classList.remove('spinning');
            updateTrackButtons();
            stopSimulation();
        } else {
            isPlaying = true;
            playPauseBtn.textContent = '⏸';
            if (vinylRecord) vinylRecord.classList.add('spinning');
            updateTrackButtons();

            if (hasAudioError) {
                // Resume simulation
                startSimulation();
            } else {
                playerAudio.play()
                    .then(() => {
                        if (missingBanner) missingBanner.style.display = 'none';
                    })
                    .catch(() => {
                        hasAudioError = true;
                        if (missingBanner) missingBanner.style.display = 'block';
                        startSimulation();
                    });
            }
        }
    }

    function playTrack(index) {
        if (currentIndex === index && isPlaying) {
            togglePlay();
            return;
        }
        const wasPlaying = isPlaying;
        if (wasPlaying) {
            playerAudio.pause();
            stopSimulation();
        }
        loadSong(index, true);
    }

    // ---- Event Listeners ----
    if (playPauseBtn) playPauseBtn.addEventListener('click', togglePlay);

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (isPlaying) {
                playerAudio.pause();
                stopSimulation();
                isPlaying = false;
                playPauseBtn.textContent = '▶';
                if (vinylRecord) vinylRecord.classList.remove('spinning');
            }
            const newIndex = (currentIndex - 1 + playlist.length) % playlist.length;
            loadSong(newIndex, true);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (isPlaying) {
                playerAudio.pause();
                stopSimulation();
                isPlaying = false;
                playPauseBtn.textContent = '▶';
                if (vinylRecord) vinylRecord.classList.remove('spinning');
            }
            const newIndex = (currentIndex + 1) % playlist.length;
            loadSong(newIndex, true);
        });
    }

    trackPlayBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            playTrack(parseInt(btn.dataset.index));
        });
    });

    trackItems.forEach((item) => {
        item.addEventListener('click', () => {
            playTrack(parseInt(item.dataset.index));
        });
    });

    // Real audio events
    playerAudio.addEventListener('timeupdate', () => {
        if (hasAudioError) return;
        if (playerAudio.duration && !isNaN(playerAudio.duration)) {
            const progress = (playerAudio.currentTime / playerAudio.duration) * 100;
            progressBar.value = progress;
            currentTimeDisplay.textContent = formatTime(playerAudio.currentTime);
        }
    });

    playerAudio.addEventListener('loadedmetadata', () => {
        if (!hasAudioError && playerAudio.duration) {
            totalDurationDisplay.textContent = formatTime(playerAudio.duration);
        }
    });

    playerAudio.addEventListener('ended', () => {
        if (hasAudioError) return;
        isPlaying = false;
        playPauseBtn.textContent = '▶';
        if (vinylRecord) vinylRecord.classList.remove('spinning');
        const newIndex = (currentIndex + 1) % playlist.length;
        loadSong(newIndex, true);
    });

    // Seek
    progressBar.addEventListener('input', () => {
        if (hasAudioError) {
            // Sim seek: update time display
            const total = 240; // sim duration
            const seekTime = (progressBar.value / 100) * total;
            currentTimeDisplay.textContent = formatTime(seekTime);
            return;
        }
        if (playerAudio.duration) {
            const seekTime = (progressBar.value / 100) * playerAudio.duration;
            playerAudio.currentTime = seekTime;
            currentTimeDisplay.textContent = formatTime(seekTime);
        }
    });

    // Load first song
    loadSong(0, false);
    // Show banner if files are missing (detected on first play attempt)
    setTimeout(() => {
        if (hasAudioError && missingBanner) missingBanner.style.display = 'block';
    }, 500);
});

// ==========================================
// LOAD CONFETTI LIBRARY
// ==========================================
const confettiScript = document.createElement('script');
confettiScript.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
document.head.appendChild(confettiScript);

// ==========================================
// CUTE SPARKLE TRAIL (cursors)
// ==========================================
(function sparkleTrail() {
    const colors = ['#FFB6C1', '#FF6B8A', '#FF1493', '#FFC0CB', '#FFF0F5'];
    let particles = [];

    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        const size = 6 + Math.random() * 10;
        sparkle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            pointer-events: none;
            z-index: 9999;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            box-shadow: 0 0 15px ${colors[Math.floor(Math.random() * colors.length)]};
            animation: sparkleFade 0.8s ease forwards;
        `;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }

    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.3) return; // 30% chance – subtle
        createSparkle(e.clientX, e.clientY);
    });
})();

