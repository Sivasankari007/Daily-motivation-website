// quotes array is now loaded from quotes.js

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const copyQuoteBtn = document.getElementById('copy-quote-btn');
const quoteCard = document.getElementById('quote-card');
const categoryBtns = document.querySelectorAll('.category-btn');

let currentCategory = 'all';

function getRandomQuote() {
    const filteredQuotes = currentCategory === 'all'
        ? quotes
        : quotes.filter(q => q.category === currentCategory);

    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    return filteredQuotes[randomIndex];
}

function displayQuote() {
    quoteCard.style.opacity = '0';
    quoteCard.style.transform = 'translateY(10px)';

    setTimeout(() => {
        const quote = getRandomQuote();
        if (quote) {
            quoteText.textContent = quote.text;
            quoteAuthor.textContent = quote.author;
        } else {
            quoteText.textContent = "No quotes available in this category.";
            quoteAuthor.textContent = "";
        }

        quoteCard.style.opacity = '1';
        quoteCard.style.transform = 'translateY(0)';
    }, 400);
}

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        displayQuote();
    });
});

function copyToClipboard() {
    const textToCopy = `"${quoteText.textContent}" — ${quoteAuthor.textContent}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
        // Simple visual feedback
        const originalText = copyQuoteBtn.innerHTML;
        copyQuoteBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

        setTimeout(() => {
            copyQuoteBtn.innerHTML = originalText;
        }, 2000);
    });
}

// Event Listeners
newQuoteBtn.addEventListener('click', displayQuote);
copyQuoteBtn.addEventListener('click', copyToClipboard);

// Initial Load
window.addEventListener('DOMContentLoaded', () => {
    // Small delay for initial animation
    setTimeout(displayQuote, 500);
});
