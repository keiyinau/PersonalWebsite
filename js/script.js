// Function to load HTML content into a placeholder
function loadInclude(file, placeholderId) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(placeholderId).innerHTML = data;
        })
        .catch(error => console.error('Error loading include:', error));
}

// Load nav and footer on page load
document.addEventListener('DOMContentLoaded', () => {
    // Calculate relative path to 'includes/' based on current depth
    const pathname = window.location.pathname;
    const parts = pathname.split('/').filter(part => part && part !== '');  // Remove empty parts and filename
    const depth = parts.length - 1;  // Depth from root (0 for root pages)
    let relativePath = '';
    for (let i = 0; i < depth; i++) {
        relativePath += '../';
    }
    const basePath = relativePath + 'includes/';
    
    const navPath = basePath + 'nav.html';
    const footerPath = basePath + 'footer.html';
    
    loadInclude(navPath, 'nav-placeholder');
    loadInclude(footerPath, 'footer-placeholder');
    
    // Wait a bit for nav to load before highlighting active link
    setTimeout(() => {
        const currentPage = window.location.pathname.split('/').pop();
        document.querySelectorAll('nav ul li a').forEach(link => {
            // Adjust for nested hrefs if needed; assumes hrefs are relative or root-based
            const linkHref = link.getAttribute('href').split('/').pop();
            if (linkHref === currentPage) {
                link.classList.add('active');
            }
        });
    }, 100);  // Small delay to ensure nav is loaded
});

// Rest of the script.js from before (smooth scroll, back-to-top)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const backToTop = document.createElement('div');
backToTop.id = 'back-to-top';
backToTop.innerHTML = '↑';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('DOMContentLoaded', () => {
    // Your existing code (load includes, etc.)...

    // Auto-render KaTeX
    renderMathInElement(document.body, {
        delimiters: [
            {left: '$$', right: '$$', display: true},  // Block math
            {left: '$', right: '$', display: false},  // Inline math
            {left: '\\(', right: '\\)', display: false},
            {left: '\\[', right: '\\]', display: true}
        ],
        throwOnError: false  // Don't crash on invalid LaTeX
    });
});
// Function to go back to previous page
function goBack() {
    if (window.history.length > 1) {  // Check if there's history to go back
        window.history.back();
    } else {
        // Fallback: Go to home if no history (e.g., direct access)
        window.location.href = relativeHomePath();  // Helper to get root-relative home
    }
}

// Helper to get path to index.html based on depth (similar to includes logic)
function relativeHomePath() {
    const pathname = window.location.pathname;
    const parts = pathname.split('/').filter(part => part !== '');
    const dirParts = parts.slice(0, -1);  // Exclude filename
    const depth = dirParts.length;
    let relativePath = '';
    for (let i = 0; i < depth; i++) {
        relativePath += '../';
    }
    return relativePath + 'index.html';
}