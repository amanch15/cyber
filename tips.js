// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(102, 126, 234, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Tip filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const tipCards = document.querySelectorAll('.tip-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        tipCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.classList.add('hidden');
            }
        });
    });
});

// Copy tip functionality
function copyTip(text) {
    navigator.clipboard.writeText(text).then(() => {
        const btn = event.target.closest('.tip-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.background = '#10b981';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '#667eea';
        }, 2000);
    });
}

// Quiz functionality
const quizData = [
    {
        question: "What is the minimum length for a strong password?",
        options: ["6 characters", "8 characters", "12+ characters", "20 characters"],
        correct: 2
    },
    {
        question: "What does 2FA stand for?",
        options: ["Two Factor Access", "Two Factor Authentication", "Two File Access", "Two Folder Authentication"],
        correct: 1
    },
    {
        question: "Should you click links in suspicious emails?",
        options: ["Yes, always", "No, verify first", "Only from friends", "Only during work hours"],
        correct: 1
    },
    {
        question: "What should you use on public WiFi?",
        options: ["Nothing special", "VPN", "Mobile hotspot only", "Turn off WiFi"],
        correct: 1
    },
    {
        question: "How often should you update your software?",
        options: ["Never", "When you remember", "As soon as updates are available", "Once a year"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

function loadQuestion() {
    const questionData = quizData[currentQuestion];
    document.getElementById('question-text').textContent = questionData.question;
    document.getElementById('current-question').textContent = currentQuestion + 1;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.textContent = option;
        optionEl.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionEl);
    });
    
    document.getElementById('next-btn').disabled = true;
    updateProgress();
}

function selectOption(selectedIndex) {
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected', 'correct', 'incorrect');
        if (index === selectedIndex) {
            option.classList.add('selected');
        }
    });
    
    userAnswers[currentQuestion] = selectedIndex;
    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    const selectedAnswer = userAnswers[currentQuestion];
    if (selectedAnswer === quizData[currentQuestion].correct) {
        score++;
    }
    
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function updateProgress() {
    const progress = ((currentQuestion) / quizData.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
}

function showResults() {
    document.querySelector('.quiz-container').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';
    
    const percentage = Math.round((score / quizData.length) * 100);
    document.getElementById('final-score').textContent = `${score}/${quizData.length} (${percentage}%)`;
    
    let message = '';
    if (percentage === 100) {
        message = '🎉 Perfect! You\'re a cybersecurity expert!';
    } else if (percentage >= 80) {
        message = 'Excellent! Great job on cybersecurity awareness!';
    } else if (percentage >= 60) {
        message = 'Good work! Keep learning to improve your skills.';
    } else {
        message = 'Time to review the tips! Practice makes perfect.';
    }
    
    document.getElementById('score-message').textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    document.querySelector('.quiz-container').style.display = 'block';
    document.getElementById('quiz-results').style.display = 'none';
    loadQuestion();
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe tip cards
tipCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Initialize quiz
document.addEventListener('DOMContentLoaded', () => {
    loadQuestion();
    
    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    hero.style.transform = `translateY(${speed}px)`;
});