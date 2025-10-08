// Blog functionality for VanPartStorage website

document.addEventListener('DOMContentLoaded', function() {
    initBlogFilters();
    initBlogSearch();
    initReadingProgress();
    initArticleSharing();
});

// Initialize blog category filters
function initBlogFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const articles = document.querySelectorAll('.blog-card');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter articles
            articles.forEach(article => {
                if (category === 'all' || article.dataset.category === category) {
                    article.style.display = 'block';
                    article.classList.add('animate-fadeInUp');
                } else {
                    article.style.display = 'none';
                }
            });
            
            // Track filter usage
            if (window.VanPartStorage) {
                window.VanPartStorage.trackEvent('Blog', 'Filter', category);
            }
        });
    });
    
    // Check URL parameters for initial filter
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        const targetBtn = document.querySelector(`[data-category="${categoryParam}"]`);
        if (targetBtn) {
            targetBtn.click();
        }
    }
}

// Initialize blog search
function initBlogSearch() {
    // Search functionality can be added here
    const searchInput = document.getElementById('blog-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const articles = document.querySelectorAll('.blog-card');
            
            articles.forEach(article => {
                const title = article.querySelector('.article-title').textContent.toLowerCase();
                const excerpt = article.querySelector('.article-excerpt').textContent.toLowerCase();
                const category = article.querySelector('.article-category').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || excerpt.includes(searchTerm) || category.includes(searchTerm)) {
                    article.style.display = 'block';
                } else {
                    article.style.display = 'none';
                }
            });
        });
    }
}

// Initialize reading progress bar
function initReadingProgress() {
    // Only on article pages
    if (document.querySelector('.article-content')) {
        createReadingProgressBar();
    }
}

// Create reading progress bar
function createReadingProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: rgba(0,0,0,0.1);
        z-index: 9999;
    `;
    
    const progressBarFill = progressBar.querySelector('.reading-progress-bar');
    progressBarFill.style.cssText = `
        height: 100%;
        background: linear-gradient(90deg, #2563eb, #7c3aed);
        width: 0%;
        transition: width 0.3s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    // Update progress on scroll
    window.addEventListener('scroll', function() {
        const article = document.querySelector('.article-content');
        if (!article) return;
        
        const articleTop = article.offsetTop;
        const articleHeight = article.offsetHeight;
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset;
        
        const progress = Math.min(100, Math.max(0, 
            ((scrollTop - articleTop + windowHeight) / articleHeight) * 100
        ));
        
        progressBarFill.style.width = progress + '%';
    });
}

// Initialize article sharing
function initArticleSharing() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = this.dataset.url || window.location.href;
            const title = this.dataset.title || document.title;
            const platform = this.dataset.platform;
            
            shareArticle(url, title, platform);
        });
    });
}

// Share article on social media
function shareArticle(url, title, platform) {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    
    let shareUrl = '';
    
    switch (platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
            break;
        case 'email':
            shareUrl = `mailto:?subject=${encodedTitle}&body=${encodedUrl}`;
            break;
        default:
            // Use Web Share API if available
            if (navigator.share) {
                navigator.share({
                    title: title,
                    url: url
                });
                return;
            }
            return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    // Track sharing
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Blog', 'Share', platform);
    }
}

// Calculate reading time
function calculateReadingTime(text) {
    const wordsPerMinute = 200;
    const wordCount = text.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    return readingTime;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
}

// Get related articles
function getRelatedArticles(currentCategory, currentId, limit = 3) {
    const articles = document.querySelectorAll('.blog-card');
    const related = [];
    
    articles.forEach(article => {
        if (article.dataset.category === currentCategory && 
            article.dataset.id !== currentId && 
            related.length < limit) {
            related.push(article);
        }
    });
    
    return related;
}

// Create related articles section
function createRelatedArticles(currentCategory, currentId) {
    const related = getRelatedArticles(currentCategory, currentId);
    
    if (related.length === 0) return '';
    
    let html = '<div class="related-articles"><h3>Related Articles</h3><div class="related-grid">';
    
    related.forEach(article => {
        const title = article.querySelector('.article-title').textContent;
        const link = article.querySelector('.article-title a').href;
        const image = article.querySelector('.article-image img').src;
        const excerpt = article.querySelector('.article-excerpt').textContent;
        
        html += `
            <article class="related-article">
                <div class="related-image">
                    <img src="${image}" alt="${title}">
                </div>
                <div class="related-content">
                    <h4><a href="${link}">${title}</a></h4>
                    <p>${excerpt}</p>
                </div>
            </article>
        `;
    });
    
    html += '</div></div>';
    return html;
}

// Initialize article navigation
function initArticleNavigation() {
    const prevBtn = document.querySelector('.article-nav-prev');
    const nextBtn = document.querySelector('.article-nav-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Navigate to previous article
            const prevUrl = this.href;
            if (prevUrl) {
                window.location.href = prevUrl;
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Navigate to next article
            const nextUrl = this.href;
            if (nextUrl) {
                window.location.href = nextUrl;
            }
        });
    }
}

// Initialize article comments (if implemented)
function initArticleComments() {
    const commentForm = document.getElementById('comment-form');
    
    if (commentForm) {
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const comment = {
                name: formData.get('name'),
                email: formData.get('email'),
                comment: formData.get('comment'),
                timestamp: new Date().toISOString(),
                id: Date.now().toString()
            };
            
            // Save comment to localStorage
            const comments = JSON.parse(localStorage.getItem('articleComments') || '{}');
            const articleId = this.dataset.articleId;
            
            if (!comments[articleId]) {
                comments[articleId] = [];
            }
            
            comments[articleId].push(comment);
            localStorage.setItem('articleComments', JSON.stringify(comments));
            
            // Add comment to display
            addCommentToDisplay(comment);
            
            // Reset form
            this.reset();
            
            // Show success message
            if (window.FormHandler) {
                window.FormHandler.showNotification('Comment submitted successfully!', 'success');
            }
        });
    }
}

// Add comment to display
function addCommentToDisplay(comment) {
    const commentsContainer = document.getElementById('comments-container');
    if (!commentsContainer) return;
    
    const commentElement = document.createElement('div');
    commentElement.className = 'comment';
    commentElement.innerHTML = `
        <div class="comment-header">
            <span class="comment-author">${comment.name}</span>
            <span class="comment-date">${formatDate(comment.timestamp)}</span>
        </div>
        <div class="comment-content">
            <p>${comment.comment}</p>
        </div>
    `;
    
    commentsContainer.appendChild(commentElement);
}

// Load comments for article
function loadComments(articleId) {
    const comments = JSON.parse(localStorage.getItem('articleComments') || '{}');
    const articleComments = comments[articleId] || [];
    
    const commentsContainer = document.getElementById('comments-container');
    if (!commentsContainer) return;
    
    commentsContainer.innerHTML = '';
    
    if (articleComments.length === 0) {
        commentsContainer.innerHTML = '<p>No comments yet. Be the first to comment!</p>';
        return;
    }
    
    articleComments.forEach(comment => {
        addCommentToDisplay(comment);
    });
}

// Export functions
window.BlogHandler = {
    shareArticle,
    calculateReadingTime,
    formatDate,
    getRelatedArticles,
    createRelatedArticles,
    loadComments
};
