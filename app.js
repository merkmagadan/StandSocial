// ===== SAMPLE DATA =====
const ITEMS = [
  {
    id: 1, title: "Bohemian Box Braids", category: "hairstyle", gender: "female",
    hairType: "coily", color: "black", porosity: "low", length: "long",
    rating: 4.8, likes: 2340, emoji: "👩🏾‍🦱",
    gradient: "linear-gradient(135deg, #ff9a9e, #fecfef)",
    tags: ["braids", "protective"], video: false
  },
  {
    id: 2, title: "Modern Fade Haircut", category: "haircut", gender: "male",
    hairType: "straight", color: "black", porosity: "medium", length: "short",
    rating: 4.6, likes: 1870, emoji: "💈",
    gradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    tags: ["fade", "clean"], video: false
  },
  {
    id: 3, title: "Pastel Pink Balayage Tutorial", category: "tutorial", gender: "female",
    hairType: "wavy", color: "colorful", porosity: "medium", length: "long",
    rating: 4.9, likes: 5620, emoji: "🎨",
    gradient: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    tags: ["balayage", "color"], video: true
  },
  {
    id: 4, title: "Platinum Blonde Transformation", category: "dye", gender: "unisex",
    hairType: "straight", color: "blonde", porosity: "high", length: "medium",
    rating: 4.5, likes: 3100, emoji: "⚡",
    gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)",
    tags: ["blonde", "transformation"], video: true
  },
  {
    id: 5, title: "Curly Shag Cut", category: "haircut", gender: "female",
    hairType: "curly", color: "brown", porosity: "high", length: "medium",
    rating: 4.7, likes: 1950, emoji: "✨",
    gradient: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    tags: ["curly", "shag"], video: false
  },
  {
    id: 6, title: "Twist Out Masterclass", category: "tutorial", gender: "unisex",
    hairType: "coily", color: "black", porosity: "high", length: "medium",
    rating: 4.9, likes: 4200, emoji: "🌀",
    gradient: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    tags: ["twists", "natural"], video: true
  },
  {
    id: 7, title: "Copper Red Ombre", category: "dye", gender: "female",
    hairType: "wavy", color: "red", porosity: "medium", length: "long",
    rating: 4.4, likes: 1680, emoji: "🔥",
    gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
    tags: ["ombre", "red"], video: false
  },
  {
    id: 8, title: "Textured French Crop", category: "haircut", gender: "male",
    hairType: "straight", color: "brown", porosity: "low", length: "short",
    rating: 4.3, likes: 1120, emoji: "💇‍♂️",
    gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
    tags: ["crop", "textured"], video: false
  },
  {
    id: 9, title: "Fishtail Braid Tutorial", category: "tutorial", gender: "female",
    hairType: "straight", color: "blonde", porosity: "low", length: "long",
    rating: 4.6, likes: 2890, emoji: "🐟",
    gradient: "linear-gradient(135deg, #43e97b, #38f9d7)",
    tags: ["braid", "elegant"], video: true
  },
  {
    id: 10, title: "Vivid Purple Galaxy Hair", category: "dye", gender: "unisex",
    hairType: "wavy", color: "colorful", porosity: "high", length: "long",
    rating: 4.8, likes: 6100, emoji: "🌌",
    gradient: "linear-gradient(135deg, #6a11cb, #2575fc)",
    tags: ["galaxy", "vivid"], video: false
  },
  {
    id: 11, title: "Sleek Low Bun", category: "hairstyle", gender: "female",
    hairType: "straight", color: "black", porosity: "low", length: "long",
    rating: 4.5, likes: 2100, emoji: "💎",
    gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)",
    tags: ["updo", "elegant"], video: false
  },
  {
    id: 12, title: "Buzz Cut with Design", category: "haircut", gender: "male",
    hairType: "coily", color: "black", porosity: "medium", length: "short",
    rating: 4.7, likes: 3400, emoji: "🎯",
    gradient: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    tags: ["buzz", "art"], video: false
  },
  {
    id: 13, title: "Beach Waves How-To", category: "tutorial", gender: "female",
    hairType: "wavy", color: "brown", porosity: "medium", length: "medium",
    rating: 4.4, likes: 1750, emoji: "🌊",
    gradient: "linear-gradient(135deg, #89f7fe, #66a6ff)",
    tags: ["waves", "easy"], video: true
  },
  {
    id: 14, title: "Blue Steel Highlights", category: "dye", gender: "male",
    hairType: "straight", color: "colorful", porosity: "low", length: "short",
    rating: 4.2, likes: 980, emoji: "💙",
    gradient: "linear-gradient(135deg, #667eea, #764ba2)",
    tags: ["highlights", "bold"], video: false
  },
  {
    id: 15, title: "Bantu Knots Styling", category: "hairstyle", gender: "female",
    hairType: "coily", color: "black", porosity: "high", length: "medium",
    rating: 4.9, likes: 4800, emoji: "👑",
    gradient: "linear-gradient(135deg, #f6d365, #fda085)",
    tags: ["bantu", "protective"], video: false
  },
  {
    id: 16, title: "Curtain Bangs Guide", category: "tutorial", gender: "unisex",
    hairType: "straight", color: "brown", porosity: "medium", length: "medium",
    rating: 4.6, likes: 3200, emoji: "🪄",
    gradient: "linear-gradient(135deg, #a8edea, #fed6e3)",
    tags: ["bangs", "trending"], video: true
  },
  {
    id: 17, title: "Honey Blonde Highlights", category: "dye", gender: "female",
    hairType: "curly", color: "blonde", porosity: "medium", length: "long",
    rating: 4.5, likes: 2600, emoji: "🍯",
    gradient: "linear-gradient(135deg, #f5af19, #f12711)",
    tags: ["honey", "warm"], video: false
  },
  {
    id: 18, title: "Messy Bun Tutorial", category: "tutorial", gender: "female",
    hairType: "wavy", color: "brown", porosity: "low", length: "long",
    rating: 4.3, likes: 1900, emoji: "🎀",
    gradient: "linear-gradient(135deg, #fbc2eb, #a18cd1)",
    tags: ["messy", "casual"], video: true
  },
  {
    id: 19, title: "Wolf Cut Revolution", category: "haircut", gender: "unisex",
    hairType: "wavy", color: "brown", porosity: "medium", length: "medium",
    rating: 4.8, likes: 5100, emoji: "🐺",
    gradient: "linear-gradient(135deg, #c471f5, #fa71cd)",
    tags: ["wolf", "edgy"], video: false
  },
  {
    id: 20, title: "Cornrow Patterns Guide", category: "tutorial", gender: "unisex",
    hairType: "coily", color: "black", porosity: "high", length: "medium",
    rating: 4.9, likes: 5800, emoji: "🔷",
    gradient: "linear-gradient(135deg, #48dbfb, #0abde3)",
    tags: ["cornrows", "patterns"], video: true
  }
];

// ===== STATE =====
let currentPage = "foryou";
let likedItems = new Set();
let userRatings = {};

// ===== DOM REFS =====
const contentGrid = document.getElementById("contentGrid");
const emptyState = document.getElementById("emptyState");
const heroSection = document.getElementById("heroSection");
const sectionTitle = document.getElementById("sectionTitle");
const sectionSubtitle = document.getElementById("sectionSubtitle");
const searchInput = document.getElementById("searchInput");
const resetBtn = document.getElementById("resetFilters");

const filters = {
  gender: document.getElementById("filterGender"),
  hairType: document.getElementById("filterHairType"),
  color: document.getElementById("filterColor"),
  porosity: document.getElementById("filterPorosity"),
  length: document.getElementById("filterLength"),
  category: document.getElementById("filterCategory"),
};

// ===== NAVIGATION =====
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    currentPage = link.dataset.page;
    updateView();
  });
});

// ===== FILTERS =====
Object.values(filters).forEach(select => {
  select.addEventListener("change", render);
});

searchInput.addEventListener("input", render);

resetBtn.addEventListener("click", () => {
  Object.values(filters).forEach(s => s.value = "all");
  searchInput.value = "";
  render();
});

// ===== VIEW UPDATES =====
function updateView() {
  const pages = {
    foryou: { title: "✨ For You", subtitle: "Personalized picks based on your style preferences", showHero: true },
    trending: { title: "🔥 Trending Now", subtitle: "Most popular styles this week", showHero: false },
    tutorials: { title: "🎬 Tutorials & Videos", subtitle: "Step-by-step guides to achieve the look", showHero: false },
    catalog: { title: "📖 Full Catalog", subtitle: "Browse all hairstyles, haircuts, and colors", showHero: false }
  };

  const page = pages[currentPage];
  sectionTitle.textContent = page.title;
  sectionSubtitle.textContent = page.subtitle;
  heroSection.style.display = page.showHero ? "block" : "none";
  render();
}

// ===== GET FILTERED ITEMS =====
function getFilteredItems() {
  let items = [...ITEMS];

  // Page-specific filtering
  if (currentPage === "trending") {
    items.sort((a, b) => b.likes - a.likes);
  } else if (currentPage === "tutorials") {
    items = items.filter(i => i.category === "tutorial");
  } else if (currentPage === "foryou") {
    // Simulate "for you" by shuffling with a seed and boosting liked categories
    items = shuffleForYou(items);
  }

  // Apply filters
  const f = {
    gender: filters.gender.value,
    hairType: filters.hairType.value,
    color: filters.color.value,
    porosity: filters.porosity.value,
    length: filters.length.value,
    category: filters.category.value,
  };

  items = items.filter(item => {
    if (f.gender !== "all" && item.gender !== f.gender) return false;
    if (f.hairType !== "all" && item.hairType !== f.hairType) return false;
    if (f.color !== "all" && item.color !== f.color) return false;
    if (f.porosity !== "all" && item.porosity !== f.porosity) return false;
    if (f.length !== "all" && item.length !== f.length) return false;
    if (f.category !== "all" && item.category !== f.category) return false;
    return true;
  });

  // Search
  const query = searchInput.value.toLowerCase().trim();
  if (query) {
    items = items.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.tags.some(t => t.toLowerCase().includes(query)) ||
      item.category.toLowerCase().includes(query)
    );
  }

  return items;
}

function shuffleForYou(items) {
  // Simple personalization: boost items similar to liked ones, then shuffle
  const boosted = items.map(item => {
    let score = Math.random() * 10;
    if (likedItems.has(item.id)) score += 5;
    // Boost same categories as liked items
    for (const likedId of likedItems) {
      const likedItem = ITEMS.find(i => i.id === likedId);
      if (likedItem && likedItem.category === item.category) score += 2;
      if (likedItem && likedItem.hairType === item.hairType) score += 1;
    }
    return { item, score };
  });
  boosted.sort((a, b) => b.score - a.score);
  return boosted.map(b => b.item);
}

// ===== RENDER =====
function render() {
  const items = getFilteredItems();
  contentGrid.innerHTML = "";

  if (items.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = createCardHTML(item);
    contentGrid.appendChild(card);

    // Attach event listeners
    attachCardEvents(card, item);
  });
}

function createCardHTML(item) {
  const catClass = `card-tag-${item.category}`;
  const catLabel = { hairstyle: "Hairstyle", haircut: "Haircut", dye: "Hair Color", tutorial: "Tutorial" }[item.category];
  const rating = userRatings[item.id] ?? item.rating;
  const roundedRating = Math.round(rating);
  const isLiked = likedItems.has(item.id);
  const likes = item.likes + (isLiked ? 1 : 0);

  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<span class="star ${i <= roundedRating ? 'filled' : 'empty'}" data-star="${i}">★</span>`;
  }

  return `
    <div class="card-image-wrapper">
      <div class="card-placeholder" style="background: ${item.gradient}">
        ${item.emoji}
      </div>
      ${item.video ? '<span class="card-video-badge">▶ Video</span>' : ''}
    </div>
    <div class="card-body">
      <div class="card-tags">
        <span class="card-tag ${catClass}">${catLabel}</span>
        ${item.tags.map(t => `<span class="card-tag" style="background:#f0f0f5;color:#666">${t}</span>`).join('')}
      </div>
      <div class="card-title">${item.title}</div>
      <div class="card-info">
        <span class="card-info-chip">${item.gender}</span>
        <span class="card-info-chip">${item.hairType}</span>
        <span class="card-info-chip">${item.color}</span>
        <span class="card-info-chip">${item.length}</span>
      </div>
      <div class="card-meta">
        <div class="card-rating">
          ${stars}
          <span class="card-rating-value">${rating.toFixed(1)}</span>
        </div>
        <div class="card-likes">
          <span class="heart ${isLiked ? 'liked' : ''}" data-id="${item.id}">${isLiked ? '❤️' : '🤍'}</span>
          <span>${formatNumber(likes)}</span>
        </div>
      </div>
    </div>
  `;
}

function attachCardEvents(card, item) {
  // Heart / like toggle
  const heart = card.querySelector(".heart");
  if (heart) {
    heart.addEventListener("click", (e) => {
      e.stopPropagation();
      if (likedItems.has(item.id)) {
        likedItems.delete(item.id);
      } else {
        likedItems.add(item.id);
      }
      render();
    });
  }

  // Star rating
  card.querySelectorAll(".star").forEach(star => {
    star.addEventListener("click", (e) => {
      e.stopPropagation();
      const value = parseInt(star.dataset.star);
      userRatings[item.id] = value;
      render();
    });
  });
}

// ===== UTILS =====
function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return n.toString();
}

// ===== HERO TAG CLICKS =====
document.querySelectorAll(".hero-tags .tag").forEach(tag => {
  tag.addEventListener("click", () => {
    searchInput.value = tag.textContent.trim();
    render();
  });
});

// ===== INIT =====
updateView();
