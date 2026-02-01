document.addEventListener('DOMContentLoaded', () => {
    // Hero Animation
    const hero = document.querySelector('.hero');
    setTimeout(() => {
        hero.classList.add('loaded');
    }, 100);

    // Dynamic Card Injection
    const gallery = document.getElementById('gallery');

    const imageFiles = [
        "Screenshot_2026-02-01-23-29-16-394_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-29-34-302_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-29-50-922_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-30-05-174_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-30-17-697_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-30-32-933_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-30-56-790_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-31-17-394_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-31-34-656_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-31-49-321_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-32-11-014_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-32-46-703_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-33-02-376_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-33-15-582_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-33-33-840_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-33-54-205_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-34-58-824_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-35-23-302_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-35-49-529_com.instagram.android-edit.jpg",
        "Screenshot_2026-02-01-23-36-09-299_com.instagram.android-edit.jpg"
    ];

    imageFiles.forEach((filename, index) => {
        const i = index + 1;
        const card = document.createElement('div');
        card.classList.add('card');
        card.id = `card-${i}`;

        // Create inner HTML structure
        const imgPath = `assets/${filename}`;
        const placeholder = `https://placehold.co/600x800/1a1a1a/gold?text=Photo+${i}`;

        card.innerHTML = `
            <div class="card-inner">
                <img src="${imgPath}" onerror="this.onerror=null; this.src='${placeholder}'" alt="Memory ${i}">
                <div class="caption">Memory ${i}</div>
            </div>
            <!-- Background blur effect could be added here if needed, keeping it simple for now -->
        `;

        gallery.appendChild(card);
    });

    // Card Stacking Effect
    // Re-query cards now that they are injected
    const cards = document.querySelectorAll('.card');

    const transformCards = () => {
        const windowHeight = window.innerHeight;

        cards.forEach((card, index) => {
            // For the last card, we don't need to scale it down based on a next card
            const nextCard = cards[index + 1];

            if (nextCard) {
                const nextRect = nextCard.getBoundingClientRect();
                const diff = nextRect.top;

                if (diff < windowHeight && diff > 0) {
                    const progress = 1 - (diff / windowHeight);
                    const scale = 1 - (progress * 0.05);
                    const brightness = 100 - (progress * 10);

                    const inner = card.querySelector('.card-inner');
                    inner.style.transform = `scale(${scale})`;
                    inner.style.filter = `brightness(${brightness}%)`;
                } else if (diff <= 0) {
                    const inner = card.querySelector('.card-inner');
                    inner.style.transform = `scale(0.95)`;
                    inner.style.filter = `brightness(90%)`;
                } else {
                    const inner = card.querySelector('.card-inner');
                    inner.style.transform = `scale(1)`;
                    inner.style.filter = `brightness(100%)`;
                }
            }
        });
    };

    window.addEventListener('scroll', () => {
        window.requestAnimationFrame(transformCards);
    });

    // Initial call
    transformCards();

    // Background Music Logic
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;

    const toggleMusic = () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.innerHTML = '🎵 Play Music';
            musicBtn.classList.remove('playing');
        } else {
            audio.play().then(() => {
                musicBtn.innerHTML = '⏸ Pause Music';
                musicBtn.classList.add('playing');
            }).catch(e => {
                console.log("Audio play failed:", e);
            });
        }
        isPlaying = !isPlaying;
    };

    musicBtn.addEventListener('click', toggleMusic);

    // Attempt Autoplay
    // Many browsers block this, so we handle the promise rejection silently
    // If it works, great. If not, user has the button.
    const attemptAutoplay = () => {
        audio.volume = 0.5; // Start with 50% volume
        audio.play().then(() => {
            isPlaying = true;
            musicBtn.innerHTML = '⏸ Pause Music';
            musicBtn.classList.add('playing');
        }).catch(error => {
            console.log("Autoplay blocked, waiting for user interaction");
        });
    };

    // Try to play immediately, and also on first user interaction if blocked
    attemptAutoplay();

    const triggerMusic = () => {
        if (!isPlaying) {
            attemptAutoplay();
        }
        // Remove listeners once triggered
        window.removeEventListener('click', triggerMusic);
        window.removeEventListener('touchstart', triggerMusic);
        window.removeEventListener('scroll', triggerMusic);
        window.removeEventListener('keydown', triggerMusic);
    };

    window.addEventListener('click', triggerMusic);
    window.addEventListener('touchstart', triggerMusic);
    window.addEventListener('scroll', triggerMusic);
    window.addEventListener('keydown', triggerMusic);
});
