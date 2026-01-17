// Lấy các phần tử DOM
const countdownSection = document.getElementById('countdownSection');
const birthdayMessage = document.getElementById('birthdayMessage');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const dateInfo = document.getElementById('dateInfo');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const birthdayInput = document.getElementById('birthdayInput');
const nameInput = document.getElementById('nameInput');
const messageInput = document.getElementById('messageInput');
const saveBtn = document.getElementById('saveBtn');
const giftBox = document.getElementById('giftBox');
const giftContainer = document.getElementById('giftContainer');
const celebrationContent = document.getElementById('celebrationContent');
const personalMessage = document.getElementById('personalMessage');

// Đặt ngày sinh nhật mặc định là 18 tháng 1
const defaultBirthday = '2026-01-18';
// Để test: đổi thành ngày hôm nay nếu cần
// const defaultBirthday = '2026-01-17';
let birthdayDate = localStorage.getItem('birthdayDate') || defaultBirthday;
let birthdayName = localStorage.getItem('birthdayName') || 'Châu cute 🐧';
let birthdayCustomMessage = localStorage.getItem('birthdayCustomMessage') || 'Bn chúc Châu sinh nhật vui vẻ nha nhớ kèo mỳ cay Châu bao nhá :))\n\nThời gian đã thoắt thoải trôi đưa rồi thế nên ae mình hãy tạo ra những dấu ấn đặc biệt cho đời nha, hãy làm chính mình đừng để lạc mất cái tôi trong cuộc sống muôn màu này, hãy tốt lên mỗi ngày nha.\n\nT chúc Châu cao lên 🐧 học giỏi và hãy nhớ giữ liên lạc dù đã trải qua và đừng làm mất dấu ấn của mình trong cuộc sống nha.\n\nHãy tin tưởng vào cuộc đời mình và sẵn sàng đối mặt với thử thách trong cuộc sống muôn vàn trạng này nha.\n\nFrom kèo mỳ cay 🐧';

// Lưu ngày mặc định nếu chưa có
if (!localStorage.getItem('birthdayDate')) {
    localStorage.setItem('birthdayDate', defaultBirthday);
}

// Toggle settings panel
settingsBtn.addEventListener('click', () => {
    settingsPanel.classList.toggle('active');
});

// Lưu tất cả cài đặt
saveBtn.addEventListener('click', () => {
    const selectedDate = birthdayInput.value;
    const selectedName = nameInput.value.trim();
    const selectedMessage = messageInput.value.trim();
    
    if (selectedDate) {
        localStorage.setItem('birthdayDate', selectedDate);
        birthdayDate = selectedDate;
        
        if (selectedName) {
            localStorage.setItem('birthdayName', selectedName);
            birthdayName = selectedName;
        }
        
        if (selectedMessage) {
            localStorage.setItem('birthdayCustomMessage', selectedMessage);
            birthdayCustomMessage = selectedMessage;
        }
        
        settingsPanel.classList.remove('active');
        updateCountdown();
        alert('✅ Đã lưu thành công!');
    } else {
        alert('Vui lòng chọn ngày sinh nhật!');
    }
});

// Hàm định dạng số thành 2 chữ số
function formatNumber(num) {
    return num < 10 ? '0' + num : num;
}

// Hàm cập nhật đếm ngược
function updateCountdown() {
    if (!birthdayDate) {
        dateInfo.textContent = 'Vui lòng cài đặt ngày sinh nhật!';
        return;
    }

    const now = new Date().getTime();
    const birthday = new Date(birthdayDate).getTime();
    
    // Tính năm hiện tại cho ngày sinh nhật
    const currentYear = new Date().getFullYear();
    const birthdayThisYear = new Date(birthdayDate);
    birthdayThisYear.setFullYear(currentYear);
    
    // Nếu sinh nhật năm nay đã qua, tính cho năm sau
    let targetDate = birthdayThisYear.getTime();
    if (targetDate < now) {
        birthdayThisYear.setFullYear(currentYear + 1);
        targetDate = birthdayThisYear.getTime();
    }

    const distance = targetDate - now;

    // Kiểm tra nếu đã đến ngày sinh nhật
    const todayDate = new Date();
    const birthdayDateObj = new Date(birthdayDate);
    
    if (todayDate.getDate() === birthdayDateObj.getDate() && 
        todayDate.getMonth() === birthdayDateObj.getMonth()) {
        // Hiển thị thông điệp sinh nhật
        countdownSection.classList.add('hidden');
        birthdayMessage.classList.add('active');
        return;
    }

    // Tính toán thời gian
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Cập nhật hiển thị
    daysEl.textContent = formatNumber(days);
    hoursEl.textContent = formatNumber(hours);
    minutesEl.textContent = formatNumber(minutes);
    secondsEl.textContent = formatNumber(seconds);

    // Hiển thị thông tin ngày
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = birthdayThisYear.toLocaleDateString('vi-VN', options);
    dateInfo.textContent = `Sinh nhật: ${dateStr}`;

    // Đảm bảo hiển thị đúng section
    countdownSection.classList.remove('hidden');
    birthdayMessage.classList.remove('active');
}

// Cập nhật mỗi giây
setInterval(updateCountdown, 1000);

// Chạy lần đầu
updateCountdown();

// Đặt giá trị mặc định cho input nếu đã có
if (birthdayDate) {
    birthdayInput.value = birthdayDate;
}
if (birthdayName) {
    nameInput.value = birthdayName;
}
if (birthdayCustomMessage) {
    messageInput.value = birthdayCustomMessage;
}

// ===== PARTICLES BACKGROUND =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ===== FLOATING EMOJIS =====
function createFloatingEmojis() {
    const emojis = ['🎈', '🎉', '🎊', '🎁', '🎂', '🌟', '✨', '💖', '🎀', '🦄'];
    const container = document.getElementById('floatingEmojis');
    
    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDuration = (Math.random() * 5 + 8) + 's';
        container.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 13000);
    }, 2000);
}

// ===== CONFETTI EFFECT =====
function createConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const confettiCount = 150;
    const colors = ['#ff69b4', '#ff1493', '#ffc0cb', '#ffb6c1', '#ff6eb4', '#ffd700'];
    
    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 10 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < confettiCount; i++) {
        confettiPieces.push(new Confetti());
    }
    
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiPieces.forEach(confetti => {
            confetti.update();
            confetti.draw();
        });
        requestAnimationFrame(animateConfetti);
    }
    
    return animateConfetti;
}

let confettiAnimation = null;

// ===== GIFT BOX INTERACTION =====
if (giftBox) {
    giftBox.addEventListener('click', () => {
        giftBox.classList.add('opening');
        
        setTimeout(() => {
            giftContainer.style.display = 'none';
            celebrationContent.classList.add('show');
            
            // Start confetti
            if (!confettiAnimation) {
                confettiAnimation = createConfetti();
                confettiAnimation();
            }
            
            // Update personal message
            const messageText = birthdayCustomMessage.replace(/\n/g, '<br>');
            personalMessage.querySelector('.message').innerHTML = 
                `<strong>${birthdayName}</strong>, ${messageText}`;
        }, 600);
    });
}

// ===== SHARE FUNCTIONS =====
function shareToFacebook() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`🎉 Hôm nay là sinh nhật của ${birthdayName}! Chúc mừng sinh nhật! 🎂`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
}

function shareToTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`🎉 Hôm nay là sinh nhật của ${birthdayName}! Chúc mừng sinh nhật! 🎂`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        alert('✅ Đã copy link vào clipboard!');
    }).catch(() => {
        alert('❌ Không thể copy link. Vui lòng copy thủ công.');
    });
}

// Initialize effects
createParticles();
createFloatingEmojis();

// ===== BREAKTHROUGH FEATURES =====

// Variables for new features
let birthdayPassword = localStorage.getItem('birthdayPassword') || '';
let birthdayPhoto = localStorage.getItem('birthdayPhoto') || '';
const passwordLock = document.getElementById('passwordLock');
const passwordCheck = document.getElementById('passwordCheck');
const unlockBtn = document.getElementById('unlockBtn');
const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const passwordInput = document.getElementById('passwordInput');
const musicBtn = document.getElementById('musicBtn');
const interactiveCake = document.getElementById('interactiveCake');
const candlesContainer = document.getElementById('candles');

// Update save button to include new features
const originalSaveHandler = saveBtn.onclick;
saveBtn.onclick = function() {
    const selectedDate = birthdayInput.value;
    const selectedName = nameInput.value.trim();
    const selectedMessage = messageInput.value.trim();
    const selectedPassword = passwordInput.value.trim();
    
    if (selectedDate) {
        localStorage.setItem('birthdayDate', selectedDate);
        birthdayDate = selectedDate;
        
        if (selectedName) {
            localStorage.setItem('birthdayName', selectedName);
            birthdayName = selectedName;
        }
        
        if (selectedMessage) {
            localStorage.setItem('birthdayCustomMessage', selectedMessage);
            birthdayCustomMessage = selectedMessage;
        }
        
        if (selectedPassword) {
            localStorage.setItem('birthdayPassword', selectedPassword);
            birthdayPassword = selectedPassword;
        }
        
        if (birthdayPhoto) {
            localStorage.setItem('birthdayPhoto', birthdayPhoto);
        }
        
        settingsPanel.classList.remove('active');
        updateCountdown();
        alert('✅ Đã lưu thành công!');
    } else {
        alert('Vui lòng chọn ngày sinh nhật!');
    }
};

// Load saved password
if (birthdayPassword) {
    passwordInput.value = birthdayPassword;
}

// ===== PASSWORD LOCK =====
if (unlockBtn) {
    unlockBtn.addEventListener('click', () => {
        const enteredPassword = passwordCheck.value.trim();
        
        if (!birthdayPassword || enteredPassword === birthdayPassword) {
            passwordLock.style.display = 'none';
            giftContainer.style.display = 'flex';
            
            // Success animation
            createSuccessEffect();
        } else {
            passwordCheck.style.animation = 'shake 0.5s';
            setTimeout(() => {
                passwordCheck.style.animation = '';
            }, 500);
            alert('❌ Mật khẩu không đúng! Thử lại nhé 😊');
        }
    });
    
    passwordCheck.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            unlockBtn.click();
        }
    });
}

function createSuccessEffect() {
    const success = document.createElement('div');
    success.textContent = '✅ Mở khóa thành công!';
    success.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #4ade80, #22c55e);
        color: white;
        padding: 20px 40px;
        border-radius: 50px;
        font-size: 1.5em;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 10px 40px rgba(34, 197, 94, 0.5);
        animation: successPop 0.5s ease-out;
    `;
    document.body.appendChild(success);
    setTimeout(() => success.remove(), 2000);
}

// ===== PHOTO UPLOAD =====
if (photoInput) {
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                birthdayPhoto = event.target.result;
                photoPreview.innerHTML = `<img src="${birthdayPhoto}" alt="Birthday Photo">`;
                photoPreview.classList.add('show');
            };
            reader.readAsDataURL(file);
        }
    });
}

// Load saved photo in preview
if (birthdayPhoto && photoPreview) {
    photoPreview.innerHTML = `<img src="${birthdayPhoto}" alt="Birthday Photo">`;
    photoPreview.classList.add('show');
}

// ===== TYPING EFFECT =====
function typeText(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    element.style.width = '0';
    
    const typing = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
            element.style.borderRight = 'none';
        }
    }, speed);
}

// ===== INTERACTIVE CAKE WITH CANDLES =====
function createCandles() {
    const age = new Date().getFullYear() - new Date(birthdayDate).getFullYear();
    const candleCount = Math.min(age, 10); // Max 10 candles
    
    candlesContainer.innerHTML = '';
    for (let i = 0; i < candleCount; i++) {
        const candle = document.createElement('div');
        candle.className = 'candle';
        candle.addEventListener('click', () => blowCandle(candle));
        candlesContainer.appendChild(candle);
    }
}

function blowCandle(candle) {
    candle.classList.add('blown');
    
    // Check if all candles are blown
    setTimeout(() => {
        const allBlown = Array.from(candlesContainer.children).every(c => c.classList.contains('blown'));
        if (allBlown) {
            showWishMessage();
        }
    }, 500);
}

function showWishMessage() {
    const wish = document.createElement('div');
    wish.innerHTML = '🌟 Ước mơ của bạn sẽ thành hiện thực! 🌟';
    wish.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ffd700, #ffed4e);
        color: #ff1493;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 2em;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 10px 50px rgba(255, 215, 0, 0.6);
        animation: wishAppear 1s ease-out;
    `;
    document.body.appendChild(wish);
    
    // Start fireworks
    startFireworks();
    
    setTimeout(() => wish.remove(), 4000);
}

// ===== FIREWORKS =====
function startFireworks() {
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const fireworks = [];
    const particles = [];
    
    class Firework {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height;
            this.targetY = Math.random() * canvas.height * 0.5;
            this.speed = 5;
            this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        }
        
        update() {
            this.y -= this.speed;
            if (this.y <= this.targetY) {
                this.explode();
                return false;
            }
            return true;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        
        explode() {
            for (let i = 0; i < 50; i++) {
                particles.push(new Particle(this.x, this.y, this.color));
            }
        }
    }
    
    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.velocity = {
                x: (Math.random() - 0.5) * 8,
                y: (Math.random() - 0.5) * 8
            };
            this.alpha = 1;
            this.decay = Math.random() * 0.02 + 0.01;
        }
        
        update() {
            this.velocity.y += 0.1;
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= this.decay;
            return this.alpha > 0;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (Math.random() < 0.1) {
            fireworks.push(new Firework());
        }
        
        for (let i = fireworks.length - 1; i >= 0; i--) {
            if (!fireworks[i].update()) {
                fireworks.splice(i, 1);
            } else {
                fireworks[i].draw();
            }
        }
        
        for (let i = particles.length - 1; i >= 0; i--) {
            if (!particles[i].update()) {
                particles.splice(i, 1);
            } else {
                particles[i].draw();
            }
        }
        
        if (fireworks.length > 0 || particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
}

// ===== MUSIC CONTROL =====
let audioContext;
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (!isPlaying) {
        playBirthdaySong();
        musicBtn.classList.add('playing');
        musicBtn.textContent = '🎵';
        isPlaying = true;
    } else {
        stopBirthdaySong();
        musicBtn.classList.remove('playing');
        musicBtn.textContent = '🎵';
        isPlaying = false;
    }
});

function playBirthdaySong() {
    // Create simple birthday melody using Web Audio API
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
        { freq: 262, duration: 0.5 }, // C
        { freq: 262, duration: 0.5 }, // C
        { freq: 294, duration: 1 },   // D
        { freq: 262, duration: 1 },   // C
        { freq: 349, duration: 1 },   // F
        { freq: 330, duration: 2 },   // E
    ];
    
    let time = audioContext.currentTime;
    notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + note.duration);
        
        oscillator.start(time);
        oscillator.stop(time + note.duration);
        
        time += note.duration;
    });
}

function stopBirthdaySong() {
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
}

// ===== THEME SWITCHER =====
const themeButtons = document.querySelectorAll('.theme-btn');
themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        document.body.className = `theme-${theme}`;
        
        themeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        localStorage.setItem('selectedTheme', theme);
    });
});

// Load saved theme
const savedTheme = localStorage.getItem('selectedTheme');
if (savedTheme) {
    document.body.className = `theme-${savedTheme}`;
    document.querySelector(`[data-theme="${savedTheme}"]`)?.classList.add('active');
} else {
    document.querySelector('[data-theme="pink"]')?.classList.add('active');
}

// ===== UPDATE GIFT BOX HANDLER =====
if (giftBox) {
    giftBox.onclick = function() {
        giftBox.classList.add('opening');
        
        setTimeout(() => {
            giftContainer.style.display = 'none';
            celebrationContent.classList.add('show');
            
            // Start confetti
            if (!confettiAnimation) {
                confettiAnimation = createConfetti();
                confettiAnimation();
            }
            
            // Typing effect for title
            const titleElement = document.getElementById('typingTitle');
            typeText(titleElement, '🎊 CHÚC MỪNG SINH NHẬT! 🎊', 80);
            
            // Display photo if available
            if (birthdayPhoto) {
                const photoDiv = document.getElementById('birthdayPhoto');
                photoDiv.innerHTML = `<img src="${birthdayPhoto}" alt="Birthday Photo">`;
            }
            
            // Update personal message
            const messageText = birthdayCustomMessage.replace(/\n/g, '<br>');
            personalMessage.querySelector('.message').innerHTML = 
                `<strong>${birthdayName}</strong>, ${messageText}`;
            
            // Create candles
            createCandles();
        }, 600);
    };
}

// Check if password is required
if (birthdayPassword && passwordLock) {
    passwordLock.style.display = 'block';
    giftContainer.style.display = 'none';
} else if (passwordLock) {
    passwordLock.style.display = 'none';
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    @keyframes successPop {
        0% { transform: translate(-50%, -50%) scale(0); }
        50% { transform: translate(-50%, -50%) scale(1.1); }
        100% { transform: translate(-50%, -50%) scale(1); }
    }
    @keyframes wishAppear {
        0% { transform: translate(-50%, -50%) scale(0) rotate(-180deg); opacity: 0; }
        100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
    }
`;
document.head.appendChild(style);


// ===== SECRET SETTINGS ACCESS =====
// Press Ctrl+Shift+S to open settings panel
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'S') {
        const settingsDiv = document.querySelector('.settings');
        if (settingsDiv.style.display === 'none') {
            settingsDiv.style.display = 'block';
            settingsPanel.classList.add('active');
        } else {
            settingsDiv.style.display = 'none';
            settingsPanel.classList.remove('active');
        }
    }
});


// ===== ADVANCED BREAKTHROUGH FEATURES =====

// ===== 7. LIFE STATISTICS =====
function updateLifeStats() {
    const birthDate = new Date(birthdayDate);
    const now = new Date();
    
    // Calculate days lived
    const daysLived = Math.floor((now - birthDate) / (1000 * 60 * 60 * 24));
    const hoursLived = Math.floor((now - birthDate) / (1000 * 60 * 60));
    
    // Calculate year progress
    const yearStart = new Date(now.getFullYear(), 0, 1);
    const yearEnd = new Date(now.getFullYear() + 1, 0, 1);
    const yearProgress = ((now - yearStart) / (yearEnd - yearStart) * 100).toFixed(1);
    
    // Update display with animation
    animateNumber('daysLived', 0, daysLived, 2000);
    animateNumber('hoursLived', 0, hoursLived, 2000);
    
    const yearProgressEl = document.getElementById('yearProgress');
    if (yearProgressEl) {
        let current = 0;
        const increment = yearProgress / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= yearProgress) {
                yearProgressEl.textContent = yearProgress + '%';
                clearInterval(timer);
            } else {
                yearProgressEl.textContent = current.toFixed(1) + '%';
            }
        }, 20);
    }
}

function animateNumber(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// ===== 4. 3D CAKE INTERACTION =====
const cake3d = document.getElementById('cake3d');
const cake3dContainer = document.querySelector('.cake-3d-container');
let isDragging = false;
let startX, startY;
let currentRotationX = 10;
let currentRotationY = 0;

if (cake3d && cake3dContainer) {
    cake3d.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        cake3dContainer.classList.add('dragging');
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        currentRotationY += deltaX * 0.5;
        currentRotationX -= deltaY * 0.5;
        
        // Limit X rotation
        currentRotationX = Math.max(-90, Math.min(90, currentRotationX));
        
        cake3dContainer.style.transform = `rotateY(${currentRotationY}deg) rotateX(${currentRotationX}deg)`;
        
        startX = e.clientX;
        startY = e.clientY;
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
        cake3dContainer.classList.remove('dragging');
    });
    
    // Touch support for mobile
    cake3d.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        cake3dContainer.classList.add('dragging');
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.touches[0].clientX - startX;
        const deltaY = e.touches[0].clientY - startY;
        
        currentRotationY += deltaX * 0.5;
        currentRotationX -= deltaY * 0.5;
        
        currentRotationX = Math.max(-90, Math.min(90, currentRotationX));
        
        cake3dContainer.style.transform = `rotateY(${currentRotationY}deg) rotateX(${currentRotationX}deg)`;
        
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', () => {
        isDragging = false;
        cake3dContainer.classList.remove('dragging');
    });
}

// ===== 8. DRAWING CANVAS =====
const drawingCanvas = document.getElementById('drawingCanvas');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const clearCanvasBtn = document.getElementById('clearCanvas');
const saveDrawingBtn = document.getElementById('saveDrawing');

if (drawingCanvas) {
    const ctx = drawingCanvas.getContext('2d');
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    
    // Set canvas background
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    
    function startDrawing(e) {
        isDrawing = true;
        const rect = drawingCanvas.getBoundingClientRect();
        lastX = (e.clientX || e.touches[0].clientX) - rect.left;
        lastY = (e.clientY || e.touches[0].clientY) - rect.top;
    }
    
    function draw(e) {
        if (!isDrawing) return;
        
        e.preventDefault();
        const rect = drawingCanvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = brushSize.value;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();
        
        lastX = x;
        lastY = y;
    }
    
    function stopDrawing() {
        isDrawing = false;
    }
    
    // Mouse events
    drawingCanvas.addEventListener('mousedown', startDrawing);
    drawingCanvas.addEventListener('mousemove', draw);
    drawingCanvas.addEventListener('mouseup', stopDrawing);
    drawingCanvas.addEventListener('mouseout', stopDrawing);
    
    // Touch events
    drawingCanvas.addEventListener('touchstart', startDrawing);
    drawingCanvas.addEventListener('touchmove', draw);
    drawingCanvas.addEventListener('touchend', stopDrawing);
    
    // Clear canvas
    if (clearCanvasBtn) {
        clearCanvasBtn.addEventListener('click', () => {
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, drawingCanvas.width, drawingCanvas.height);
        });
    }
    
    // Save drawing
    if (saveDrawingBtn) {
        saveDrawingBtn.addEventListener('click', () => {
            const dataURL = drawingCanvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = 'birthday-drawing-for-chau.png';
            link.href = dataURL;
            link.click();
            
            // Show success message
            const msg = document.createElement('div');
            msg.textContent = '✅ Đã lưu tranh thành công!';
            msg.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, #4ade80, #22c55e);
                color: white;
                padding: 20px 40px;
                border-radius: 50px;
                font-size: 1.3em;
                font-weight: bold;
                z-index: 10000;
                box-shadow: 0 10px 40px rgba(34, 197, 94, 0.5);
            `;
            document.body.appendChild(msg);
            setTimeout(() => msg.remove(), 2000);
        });
    }
}

// ===== 5. QR CODE GENERATION =====
function generateQRCode() {
    const qrcodeContainer = document.getElementById('qrcode');
    if (qrcodeContainer && typeof QRCode !== 'undefined') {
        qrcodeContainer.innerHTML = '';
        new QRCode(qrcodeContainer, {
            text: window.location.href,
            width: 200,
            height: 200,
            colorDark: '#ff1493',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
}

// Initialize advanced features
setTimeout(() => {
    updateLifeStats();
    generateQRCode();
}, 1000);

// Update life stats every minute
setInterval(updateLifeStats, 60000);
