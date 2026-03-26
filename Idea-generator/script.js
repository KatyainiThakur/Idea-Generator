
const matrix = {
    tech: {
        prefixes: ["AI-Powered", "Decentralized", "Real-time", "Automated", "Serverless", "Blockchain", "Voice-controlled", "Self-learning"],
        subjects: ["Cryptocurrency", "Smart Home", "Patient Data", "E-commerce Inventory", "Social Media Sentiment", "Local Traffic", "Carbon Footprint"],
        actions: ["Analysis", "Monitoring", "Encryption", "Optimization", "Networking", "Visualization", "Scraping", "Forecasting"],
        platforms: ["Mobile App", "Chrome Extension", "Desktop Dashboard", "Telegram Bot", "IoT Device", "Web SaaS"],
        baseStack: ["Node.js", "MongoDB", "Python"]
    },
    startup: {
        prefixes: ["Hyper-local", "Subscription", "On-demand", "B2B", "Zero-waste", "Community-driven", "P2P", "White-label"],
        subjects: ["Remote Work Furniture", "Micro-learning", "Sustainable Fashion", "Pet Mental Health", "Elderly Care", "Freelance Tax", "Backyard Farming"],
        actions: ["Rental", "Marketplace", "Consulting", "Delivery", "Outsourcing", "Crowdsourcing", "Subscription", "Matching"],
        platforms: ["SaaS Platform", "Service Hub", "Marketplace", "Agency", "Network", "Hub"],
        baseStack: ["Next.js", "Stripe API", "Supabase"]
    },
    content: {
        prefixes: ["Educational", "Story-driven", "Live-streamed", "Data-heavy", "Interactive", "Niche"],
        subjects: ["Tech Newsletter", "Podcast Series", "YouTube Mini-Doc", "Twitter Growth Tool", "Digital Magazine"],
        actions: ["Production", "Curation", "Streaming", "Journalism", "Storytelling", "Automation", "Publishing"],
        platforms: ["Channel", "Series", "Portal", "Community", "Brand", "Weekly Feed"],
        baseStack: ["Figma", "Canva", "Adobe Premiere"]
    },
    study: {
        prefixes: ["Gamified", "Collaborative", "Fast-track", "In-depth", "Visual", "Quiz-based"],
        subjects: ["DSA Masterclass", "Language Learning Path", "UX Design Case Study", "System Design Workshop"],
        actions: ["Bootcamp", "Roadmap", "Workshop", "Syllabus", "Challenge", "Certification"],
        platforms: ["Course", "Guide", "Interactive Lab", "Repository", "Knowledge Base"],
        baseStack: ["GitHub", "Obsidian", "Anki", "Python"]
    }
};

// --- 2. APP STATE ---
let currentCategory = 'tech';
let currentTier = 'basic';
let currentIdea = null;
let seenTitles = new Set();
let likedIdeas = JSON.parse(localStorage.getItem('likedIdeas')) || [];

// --- 3. CORE GENERATOR ENGINE ---
function generateIdea() {
    const pool = matrix[currentCategory] || matrix.tech;
    let title = "";
    let attempts = 0;

    // PROCEDURAL GENERATION LOOP
    do {
        const pre = pool.prefixes[Math.floor(Math.random() * pool.prefixes.length)];
        const sub = pool.subjects[Math.floor(Math.random() * pool.subjects.length)];
        const act = pool.actions[Math.floor(Math.random() * pool.actions.length)];
        const plt = pool.platforms[Math.floor(Math.random() * pool.platforms.length)];

        // TIERED LOGIC: Basic (2 parts), Medium (3 parts), Pro (4 parts)
        if (currentTier === 'basic') {
            title = `${sub} ${plt}`;
        } else if (currentTier === 'medium') {
            title = `${sub} ${act} ${plt}`;
        } else {
            title = `${pre} ${sub} ${act} ${plt}`;
        }
        
        attempts++;
        if (attempts > 1000) { seenTitles.clear(); break; }
    } while (seenTitles.has(title));

    seenTitles.add(title);

    // Contextual Data Extraction
    const platformType = title.split(' ').pop().toLowerCase();

    currentIdea = {
        id: Date.now(),
        category: currentCategory,
        tier: currentTier,
        title: title,
        desc: generateDescription(currentTier, currentCategory),
        stack: getContextualStack(currentCategory, platformType),
        steps: getContextualSteps(platformType, currentTier)
    };

    renderUI();
}

// --- 4. CONTEXTUAL HELPERS ---

function generateDescription(tier, cat) {
    const descs = {
        basic: `A beginner-friendly ${cat} project focusing on core MVP features.`,
        medium: `An intermediate ${cat} build involving API integration and state management.`,
        pro: `A professional-grade ${cat} architecture featuring advanced logic and scaling.`
    };
    return descs[tier];
}

function getContextualStack(cat, platform) {
    let stack = [...matrix[cat].baseStack];
    // Specific platform injections
    if (platform.includes("extension")) stack.push("Chrome API", "Manifest V3");
    if (platform.includes("bot")) stack.push("Telegraf", "Webhooks");
    if (platform.includes("app")) stack.push("React Native", "Expo");
    return stack.join(", ");
}


function getContextualSteps(platform, tier) {
    let steps = [];

    // Step 1: Specific Start
    if (platform.includes("extension")) {
        steps.push("Research Chrome API documentation and permission scopes.");
    } else if (platform.includes("bot")) {
        steps.push("Register bot tokens and set up webhook endpoints.");
    } else {
        steps.push("Conduct user research and define the core problem statement.");
    }

    // Step 2: Build
    if (platform.includes("extension")) {
        steps.push("Build the manifest.json and background service workers.");
    } else {
        steps.push("Design a responsive UI/UX wireframe in Figma.");
    }

    // Tier-based additions
    if (tier === 'medium' || tier === 'pro') {
        steps.push("Integrate 3rd-party APIs for real-time data synchronization.");
    }
    if (tier === 'pro') {
        steps.push("Implement end-to-end encryption or AI-driven processing.");
        steps.push("Set up CI/CD pipelines for automated deployment.");
    }

    steps.push(`Final testing and deployment to ${platform.includes("extension") ? "Web Store" : "Production"}.`);
    return steps;
}

// --- 5. UI RENDERING ---
function renderUI() {
    const card = document.querySelector('.idea-card');
    card.classList.remove('animate-gen');
    void card.offsetWidth; // Trigger reflow for animation
    card.classList.add('animate-gen');

    document.getElementById('display-cat').innerText = currentIdea.category.toUpperCase();
    document.getElementById('display-tier').innerText = `${currentIdea.tier.toUpperCase()} LEVEL`;
    document.getElementById('display-tier').setAttribute('data-tier-val', currentIdea.tier);
    document.getElementById('idea-title').innerText = currentIdea.title;
    document.getElementById('idea-desc').innerText = currentIdea.desc;
    
    // Roadmap List
    const roadmapList = document.getElementById('roadmap-list');
    roadmapList.innerHTML = currentIdea.steps.map(step => `<li>${step}</li>`).join('');

    // Tech Tags
    const stackContainer = document.getElementById('stack-tags');
    stackContainer.innerHTML = currentIdea.stack.split(', ').map(s => `<span class="tag">${s}</span>`).join('');
}

// --- 6. NAVIGATION & LISTENERS ---

// Generate Button
document.getElementById('gen-btn').addEventListener('click', generateIdea);

// Category Selection
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (e.target.id === 'view-favs') return;
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.cat;
        document.getElementById('fav-screen').classList.add('hidden');
        document.getElementById('main-gen').classList.remove('hidden');
        generateIdea();
    });
});

// Tier Selection
document.querySelectorAll('.tier-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tier-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentTier = e.target.dataset.tier;
        generateIdea();
    });
});

// Favorites System
document.getElementById('save-btn').addEventListener('click', () => {
    if (likedIdeas.some(item => item.title === currentIdea.title)) {
        alert("Already saved! ⭐");
        return;
    }
    likedIdeas.push(currentIdea);
    localStorage.setItem('likedIdeas', JSON.stringify(likedIdeas));
    alert("Saved to Favorites!");
});

document.getElementById('view-favs').addEventListener('click', () => {
    document.getElementById('main-gen').classList.add('hidden');
    document.getElementById('fav-screen').classList.remove('hidden');
    renderFavorites();
});

document.getElementById('back-to-gen').addEventListener('click', () => {
    document.getElementById('fav-screen').classList.add('hidden');
    document.getElementById('main-gen').classList.remove('hidden');
});

function renderFavorites() {
    const grid = document.getElementById('fav-grid');
    grid.innerHTML = likedIdeas.length === 0 
        ? `<p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">No saved ideas yet.</p>` 
        : likedIdeas.map(idea => `
            <div class="fav-card">
                <span class="badge" style="font-size:0.6rem">${idea.category}</span>
                <h3>${idea.title}</h3>
                <p style="font-size:0.8rem; color:#94a3b8">${idea.desc}</p>
            </div>
        `).join('');
}

// Initialize on Load
generateIdea();