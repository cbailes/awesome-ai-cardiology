// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    init();
});

function init() {
    // Render all content
    renderRepositories();
    renderDatasets();
    renderTutorials();
    renderChallenges();
    renderPapers();
    renderClinicalTrials();
    renderTeams();
    renderNews();

    // Set up event listeners
    setupSearch();
    setupFilters();
    setupPaperFilters();

    // Set last updated date
    document.getElementById('last-updated').textContent = new Date().toLocaleDateString();

    // Smooth scrolling for anchor links
    setupSmoothScrolling();
}

// Render functions
function renderRepositories() {
    const container = document.getElementById('repositories-list');
    container.innerHTML = data.repositories.map(repo => `
        <div class="resource-item" data-search-content="${repo.name} ${repo.description}">
            <h4><a href="${repo.url}" target="_blank">${repo.name}</a></h4>
            <p>${repo.description}</p>
            ${repo.paper ? `<a href="${repo.paper}" target="_blank">📄 Paper</a>` : ''}
        </div>
    `).join('');
}

function renderDatasets() {
    const container = document.getElementById('datasets-list');
    container.innerHTML = data.datasets.map(dataset => `
        <div class="resource-item" data-search-content="${dataset.name} ${dataset.description || ''}">
            <h4><a href="${dataset.url}" target="_blank">${dataset.name}</a></h4>
            ${dataset.description ? `<p>${dataset.description}</p>` : ''}
            ${dataset.source ? `<span class="tag">${dataset.source}</span>` : ''}
        </div>
    `).join('');
}

function renderTutorials() {
    const container = document.getElementById('tutorials-list');
    container.innerHTML = data.tutorials.map(tutorial => `
        <div class="resource-item" data-search-content="${tutorial.title} ${tutorial.author}">
            <h4><a href="${tutorial.url}" target="_blank">${tutorial.title}</a></h4>
            <p>${tutorial.author} (${tutorial.year})</p>
        </div>
    `).join('');
}

function renderChallenges() {
    const container = document.getElementById('challenges-list');
    container.innerHTML = data.challenges.map(challenge => `
        <div class="resource-item" data-search-content="${challenge.name}">
            <h4><a href="${challenge.url}" target="_blank">${challenge.name}</a></h4>
            <span class="tag">${challenge.year}</span>
        </div>
    `).join('');
}

function renderClinicalTrials() {
    const container = document.getElementById('trials-list');
    container.innerHTML = data.clinicalTrials.map(trial => `
        <div class="resource-item" data-search-content="${trial.name} ${trial.organization}">
            <h4><a href="${trial.url}" target="_blank">${trial.name}</a></h4>
            <p>${trial.organization}</p>
        </div>
    `).join('');
}

function renderTeams() {
    const container = document.getElementById('teams-list');
    container.innerHTML = data.teams.map(team => `
        <div class="resource-item" data-search-content="${team.name}">
            <h4><a href="${team.url}" target="_blank">${team.name}</a></h4>
        </div>
    `).join('');
}

function renderNews() {
    const container = document.getElementById('news-list');
    container.innerHTML = data.news.map(item => `
        <div class="resource-item" data-search-content="${item.title} ${item.author}">
            <h4><a href="${item.url}" target="_blank">${item.title}</a></h4>
            <p>${item.author} (${item.year})</p>
        </div>
    `).join('');
}

function renderPapers() {
    const container = document.getElementById('papers-container');
    let html = '';

    // General papers
    if (papers.general && papers.general.length > 0) {
        html += `
            <div class="paper-category" data-paper-category="general">
                <h3>General & Meta Reviews</h3>
                <div class="paper-list">
                    ${papers.general.map(paper => renderPaper(paper)).join('')}
                </div>
            </div>
        `;
    }

    // Diagnostics
    if (papers.diagnostics) {
        html += `
            <div class="paper-category" data-paper-category="diagnostics">
                <h3>Diagnostics</h3>
        `;

        if (papers.diagnostics.arrhythmias) {
            html += `
                <div class="paper-subcategory">
                    <h4>Arrhythmias</h4>
                    <div class="paper-list">
                        ${papers.diagnostics.arrhythmias.map(paper => renderPaper(paper)).join('')}
                    </div>
                </div>
            `;
        }

        if (papers.diagnostics.heartFailure) {
            html += `
                <div class="paper-subcategory">
                    <h4>Heart Failure</h4>
                    <div class="paper-list">
                        ${papers.diagnostics.heartFailure.map(paper => renderPaper(paper)).join('')}
                    </div>
                </div>
            `;
        }

        html += '</div>';
    }

    // Prediction
    if (papers.prediction && papers.prediction.length > 0) {
        html += `
            <div class="paper-category" data-paper-category="prediction">
                <h3>Prediction</h3>
                <div class="paper-list">
                    ${papers.prediction.map(paper => renderPaper(paper)).join('')}
                </div>
            </div>
        `;
    }

    // Prognostics
    if (papers.prognostics && papers.prognostics.length > 0) {
        html += `
            <div class="paper-category" data-paper-category="prognostics">
                <h3>Prognostics</h3>
                <div class="paper-list">
                    ${papers.prognostics.map(paper => renderPaper(paper)).join('')}
                </div>
            </div>
        `;
    }

    // Treatment
    if (papers.treatment && papers.treatment.length > 0) {
        html += `
            <div class="paper-category" data-paper-category="treatment">
                <h3>Treatment</h3>
                <div class="paper-list">
                    ${papers.treatment.map(paper => renderPaper(paper)).join('')}
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

function renderPaper(paper) {
    return `
        <div class="paper-item" data-search-content="${paper.title} ${paper.authors}">
            <div class="paper-title">
                <a href="${paper.url}" target="_blank">${paper.title}</a>
                <span class="paper-year">${paper.year}</span>
            </div>
            <div class="paper-authors">${paper.authors}</div>
        </div>
    `;
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('search');
    const clearButton = document.getElementById('clear-search');

    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        performSearch(searchTerm);
    });

    clearButton.addEventListener('click', function() {
        searchInput.value = '';
        performSearch('');
    });
}

function performSearch(searchTerm) {
    const allItems = document.querySelectorAll('[data-search-content]');

    allItems.forEach(item => {
        const content = item.getAttribute('data-search-content').toLowerCase();

        if (searchTerm === '' || content.includes(searchTerm)) {
            item.style.display = '';

            // Highlight matching text
            if (searchTerm !== '') {
                highlightText(item, searchTerm);
            } else {
                removeHighlight(item);
            }
        } else {
            item.style.display = 'none';
        }
    });

    // Hide empty sections
    updateSectionVisibility();
}

function highlightText(element, searchTerm) {
    // Remove previous highlights
    removeHighlight(element);

    // Don't highlight links to avoid breaking them
    const textNodes = getTextNodes(element);

    textNodes.forEach(node => {
        const text = node.textContent;
        const index = text.toLowerCase().indexOf(searchTerm);

        if (index >= 0) {
            const before = text.substring(0, index);
            const match = text.substring(index, index + searchTerm.length);
            const after = text.substring(index + searchTerm.length);

            const span = document.createElement('span');
            span.innerHTML = before + '<span class="highlight">' + match + '</span>' + after;
            node.parentNode.replaceChild(span, node);
        }
    });
}

function removeHighlight(element) {
    const highlights = element.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
        const parent = highlight.parentNode;
        parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
        parent.normalize();
    });
}

function getTextNodes(element) {
    const textNodes = [];
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function(node) {
                // Skip script, style tags and link text
                if (node.parentElement.tagName === 'A' ||
                    node.parentElement.tagName === 'SCRIPT' ||
                    node.parentElement.tagName === 'STYLE') {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );

    let node;
    while (node = walker.nextNode()) {
        if (node.textContent.trim()) {
            textNodes.push(node);
        }
    }

    return textNodes;
}

// Category filters
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            filterByCategory(category);
        });
    });
}

function filterByCategory(category) {
    const sections = document.querySelectorAll('.content-section');

    sections.forEach(section => {
        if (category === 'all') {
            section.style.display = '';
        } else {
            const sectionCategory = section.getAttribute('data-category');
            if (sectionCategory === category) {
                section.style.display = '';
            } else {
                section.style.display = 'none';
            }
        }
    });
}

// Paper category filters
function setupPaperFilters() {
    const filterButtons = document.querySelectorAll('.paper-category-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-paper-category');
            filterPapersByCategory(category);
        });
    });
}

function filterPapersByCategory(category) {
    const paperCategories = document.querySelectorAll('.paper-category');

    paperCategories.forEach(section => {
        if (category === 'all') {
            section.style.display = '';
        } else {
            const sectionCategory = section.getAttribute('data-paper-category');
            if (sectionCategory === category) {
                section.style.display = '';
            } else {
                section.style.display = 'none';
            }
        }
    });
}

// Update section visibility based on visible items
function updateSectionVisibility() {
    const sections = document.querySelectorAll('.content-section');

    sections.forEach(section => {
        const items = section.querySelectorAll('[data-search-content]');
        const hasVisibleItems = Array.from(items).some(item => item.style.display !== 'none');

        // Don't hide sections that don't have searchable items
        if (items.length > 0) {
            section.style.display = hasVisibleItems ? '' : 'none';
        }
    });
}

// Smooth scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const navHeight = document.querySelector('.main-nav').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility function to create tags
function createTags(tags) {
    return tags.map(tag => `<span class="tag">${tag}</span>`).join('');
}
