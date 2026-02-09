// Create floating hearts
function createFloatingHeart() {
    var hearts = ['❤️', '💕', '💖', '💗', '💓', '💛', '💚', '💙', '💜'];
    var heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.getElementById('floatingHearts').appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 6000);
}

setInterval(createFloatingHeart, 500);

// Static hearts background
function createStaticHeart() {
    var container = document.getElementById('heartsContainer');
    var heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 6 + 's';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    container.appendChild(heart);
}

for (var i = 0; i < 15; i++) {
    createStaticHeart();
}

// Card IDs
var cardIds = [
    'questionCard',
    'yesResponse',
    'noResponse',
    'noResponse2',
    'noResponse3',
    'noResponse4',
    'finalNoResponse'
];

function showCard(id) {
    cardIds.forEach(function(cardId) {
        var el = document.getElementById(cardId);
        if (!el) return;
        if (cardId === id) {
            el.style.display = 'block';
        } else {
            el.style.display = 'none';
        }
    });
}

// Yes/No functions
function chooseYes() {
    showCard('yesResponse');
    celebrateYes();
}

function chooseNo() {
    showCard('noResponse');
}

function chooseNo2() {
    showCard('noResponse2');
}

function chooseNo3() {
    showCard('noResponse3');
}

function chooseNo4() {
    showCard('noResponse4');
}

function finalNo() {
    showCard('finalNoResponse');
}

// Runaway button effect
var runawayBtn = document.getElementById('runawayBtn');
if (runawayBtn) {
    runawayBtn.addEventListener('mousemove', function() {
        var x = Math.random() * 200 - 100;
        var y = Math.random() * 200 - 100;
        this.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
    
    runawayBtn.addEventListener('click', function(e) {
        e.preventDefault();
        var x = Math.random() * 300 - 150;
        var y = Math.random() * 300 - 150;
        this.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
    
    // Touch support for mobile
    runawayBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        var x = Math.random() * 200 - 100;
        var y = Math.random() * 200 - 100;
        this.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
}

// Extra celebration for Yes
function celebrateYes() {
    for (var i = 0; i < 30; i++) {
        setTimeout(createFloatingHeart, i * 100);
    }
}

// Show initial card
showCard('questionCard');
