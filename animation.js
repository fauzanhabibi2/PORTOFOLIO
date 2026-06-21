// Tab filtering logic
function filterPortfolio(category, button) {
    // Update active tab styling
    document.querySelectorAll('#portfolio button[data-filter]').forEach(btn => {
        btn.classList.remove('active-tab');
        btn.classList.remove('text-primary');
        btn.classList.add('text-secondary');
    });
    button.classList.add('active-tab');
    button.classList.remove('text-secondary');
    button.classList.add('text-primary');

    // Filter items
    const items = document.querySelectorAll('.filter-item');
    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.classList.remove('hidden');
            item.style.opacity = '';
            item.style.transform = '';
        } else {
            item.classList.add('hidden');
        }
    });
}

// Intro overlay - click to enter, show loading bar, play audio & hero video
const overlay = document.getElementById('intro-overlay');
const audio = document.getElementById('bg-audio');
const heroVideo = document.querySelector('section:first-of-type video');
const loadingProgress = document.getElementById('loading-progress');

if (overlay && audio) {
    overlay.addEventListener('click', () => {
        // Start loading bar
        if (loadingProgress) {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 30;
                if (progress > 95) {
                    progress = 100;
                    clearInterval(interval);
                    // Play audio & video
                    audio.play().catch(() => {});
                    if (heroVideo) heroVideo.play().catch(() => {});
                    // Fade out overlay
                    setTimeout(() => {
                        overlay.style.opacity = '0';
                        overlay.style.transition = 'opacity 0.5s ease';
                        setTimeout(() => {
                            overlay.style.display = 'none';
                        }, 500);
                    }, 300);
                }
                loadingProgress.style.width = progress + '%';
            }, 150);
        } else {
            // Fallback if no loading bar
            audio.play().catch(() => {});
            if (heroVideo) heroVideo.play().catch(() => {});
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 500);
        }
    });
}

// Portfolio video lazy play - only play when visible, pause when scrolled away
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    });
}, {
    threshold: 0.5
});

// Observe only portfolio videos (not hero video)
document.querySelectorAll('#portfolio-grid video').forEach(video => {
    videoObserver.observe(video);
});

// Micro-interactions
document.querySelectorAll('button, a').forEach(el => {
    el.addEventListener('mousedown', () => {
        el.style.transform = 'scale(0.98)';
    });
    el.addEventListener('mouseup', () => {
        el.style.transform = 'scale(1)';
    });
});
