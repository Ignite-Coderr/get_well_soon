// Create floating hearts and balloons
function createFloatingElements() {
    const container = document.getElementById('animationContainer');
    const heartColors = ['#ff6b6b', '#e91e63', '#ff4081', '#f50057'];
    const balloonColors = ['#ff6b6b', '#e91e63', '#3f51b5', '#4caf50', '#ff9800'];
    const balloonSymbols = ['🎈', '❤️', '⭐', '🎉', '🎁'];
    
    // Create hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
        heart.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        container.appendChild(heart);
    }
    
    // Create balloons
    for (let i = 0; i < 8; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.textContent = balloonSymbols[Math.floor(Math.random() * balloonSymbols.length)];
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.animationDelay = Math.random() * 8 + 's';
        balloon.style.color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        balloon.style.fontSize = (Math.random() * 1 + 2) + 'rem';
        container.appendChild(balloon);
    }
}

// Show extra message when button is clicked
function showExtraMessage() {
    const hiddenMessage = document.getElementById('hiddenMessage');
    const button = document.querySelector('button');
    
    if (hiddenMessage.style.display === 'block') {
        hiddenMessage.style.display = 'none';
        button.innerHTML = '<i class="fas fa-heart"></i> Send Healing Thoughts';
    } else {
        hiddenMessage.style.display = 'block';
        button.innerHTML = '<i class="fas fa-smile"></i> Thank You!';
        
        // Add some extra floating elements when button is clicked
        addExtraFloatingElements();
    }
}

// Add extra floating elements when button is clicked
function addExtraFloatingElements() {
    const container = document.getElementById('animationContainer');
    const heartColors = ['#ff6b6b', '#e91e63', '#ff4081'];
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = '0s';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
        heart.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
        container.appendChild(heart);
    }
}

// Ask for friend's name
function askForFriendName() {
    const name = prompt("Please enter your friend's name:", "My Dear Friend");
    if (name && name.trim() !== "") {
        document.getElementById('friendName').textContent = name;
    }
}

// Initialize the card
window.onload = function() {
    createFloatingElements();
    askForFriendName();
    
    // Add subtle card animation on load
    document.querySelector('.card').style.transform = 'rotateY(5deg) rotateX(5deg)';
    setTimeout(() => {
        document.querySelector('.card').style.transform = '';
    }, 500);
};