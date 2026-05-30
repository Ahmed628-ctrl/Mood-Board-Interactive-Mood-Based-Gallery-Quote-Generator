const moods = {
    happy: {
        color: '#fdcb6e',
        bg: '#fffdf0',
        title: 'Happy Vibes',
        subtitle: 'Spread the joy!',
        gallery: 'Happy Gallery',
        quotes: [
            'Happiness comes from your own actions.',
            'The purpose of life is to be happy.',
            'Smile more, worry less!'
        ],
        cards: [
            { img: 'https://images.unsplash.com/photo-1474540412665-1cdae210ae6b?w=400', title: 'Sunny Days', desc: 'Beautiful sunshine' },
            { img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400', title: 'Friends', desc: 'Good times together' },
            { img: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400', title: 'Celebrate', desc: 'Every moment counts' }
        ]
    },
    calm: {
        color: '#00b894',
        bg: '#f0fff4',
        title: 'Peace',
        subtitle: 'Take a deep breath',
        gallery: 'Calm Collection',
        quotes: [
            'Unplug for a few minutes.',
            'In difficulty lies opportunity.',
            'Breathe in peace, breathe out stress'
        ],
        cards: [
            { img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400', title: 'Ocean', desc: 'Waves wash worries' },
            { img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400', title: 'Forest', desc: 'Nature heals' },
            { img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400', title: 'Mountains', desc: 'Stillness' }
        ]
    },
    energetic: {
        color: '#e17055',
        bg: '#fff5f0',
        title: 'Full Energy',
        subtitle: 'The world waits for you',
        gallery: 'Energy Boost',
        quotes: [
            'Love what you do.',
            'Energy conquers all things.',
            'You have the power to create change!'
        ],
        cards: [
            { img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400', title: 'Workout', desc: 'Push your limits' },
            { img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400', title: 'Music', desc: 'Feel the rhythm' },
            { img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400', title: 'Adventure', desc: 'Say yes' }
        ]
    }
};

let currentMood = null;

function setMood(mood) {
    currentMood = mood;
    let data = moods[mood];

    document.documentElement.style.setProperty('--primary', data.color);
    document.documentElement.style.setProperty('--bg', data.bg);

    document.getElementById('title').textContent = data.title;
    document.getElementById('subtitle').textContent = data.subtitle;
    document.getElementById('gallery-title').textContent = data.gallery;

    let html = '';
    data.cards.forEach(card => {
        html += `<div class="card">
                    <img src="${card.img}" alt="${card.title}">
                    <div class="card-content">
                        <h3>${card.title}</h3>
                        <p>${card.desc}</p>
                    </div>
                </div>`;
    });
    document.getElementById('cards').innerHTML = html;

    changeQuote();
}

function changeQuote() {
    if (!currentMood) return;
    let quotes = moods[currentMood].quotes;
    let random = Math.floor(Math.random() * quotes.length);
    document.getElementById('quote').textContent = quotes[random];
}

document.getElementById('cards').addEventListener('mouseover', function(e) {
    let card = e.target.closest('.card');
    if (card) {
        card.style.transform = 'translateY(-8px) scale(1.02)';
    }
});

document.getElementById('cards').addEventListener('mouseout', function(e) {
    let card = e.target.closest('.card');
    if (card) {
        card.style.transform = 'translateY(0) scale(1)';
    }
});

setMood('happy');



const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});



