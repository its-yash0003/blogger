/* ========================================
   BLOG WEBSITE - MAIN JAVASCRIPT
   ======================================== */

// ========================================
// BLOG DATA
// ========================================

const blogPosts = [
  {
    id: 1,
    title: "Getting Started with Web Development: A Complete Guide",
    excerpt: "Learn the fundamentals of web development including HTML, CSS, and JavaScript. This comprehensive guide will help you build your first website from scratch.",
    content: `
      <p>Web development is one of the most sought-after skills in today's digital age. Whether you're looking to change careers or just want to build your own projects, understanding how to create websites is invaluable.</p>

      <h2>What is Web Development?</h2>
      <p>Web development is the process of creating websites and web applications. It encompasses everything from building simple static pages to complex web-based applications.</p>

      <h2>The Three Pillars of Web Development</h2>
      <p>There are three core technologies that form the foundation of all web development:</p>
      <ul>
        <li><strong>HTML (HyperText Markup Language)</strong> - The structure of web pages</li>
        <li><strong>CSS (Cascading Style Sheets)</strong> - The styling and layout</li>
        <li><strong>JavaScript</strong> - The interactivity and dynamic behavior</li>
      </ul>

      <h2>Getting Started with HTML</h2>
      <p>HTML is the backbone of any website. It defines the structure and content of your web pages. Here's a simple example:</p>

      <blockquote>"The best way to learn web development is to start building. Don't wait until you know everything - start with what you know and learn as you go."</blockquote>

      <h2>Next Steps</h2>
      <p>Once you're comfortable with HTML, move on to CSS for styling, then JavaScript for interactivity. Practice by building small projects and gradually increase the complexity.</p>
    `,
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    author: "John Doe",
    authorAvatar: "https://randomuser.me/api/portraits/men/1.jpg",
    date: "April 5, 2026",
    readTime: "5 min read",
    tags: ["HTML", "CSS", "JavaScript", "Beginner"]
  },
  {
    id: 2,
    title: "Mastering CSS Grid: Modern Layout Techniques",
    excerpt: "Discover the power of CSS Grid Layout and learn how to create complex, responsive layouts with ease. A complete guide for modern web designers.",
    content: `
      <p>CSS Grid Layout is the most powerful layout system available in CSS. It's a 2-dimensional system, meaning it can handle both columns and rows at the same time.</p>

      <h2>Why CSS Grid?</h2>
      <p>Unlike Flexbox which is primarily one-dimensional, Grid allows you to create complex layouts with both rows and columns working together.</p>

      <h2>Basic Grid Concepts</h2>
      <p>Here are the fundamental concepts you need to understand:</p>
      <ul>
        <li><strong>Grid Container</strong> - The parent element with display: grid</li>
        <li><strong>Grid Items</strong> - The children of the grid container</li>
        <li><strong>Grid Lines</strong> - The dividing lines of the grid</li>
        <li><strong>Grid Tracks</strong> - The space between two grid lines</li>
      </ul>

      <blockquote>"CSS Grid changes everything about how we design layouts. It's the layout system we've been waiting for."</blockquote>
    `,
    category: "CSS",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
    author: "Sarah Smith",
    authorAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
    date: "April 4, 2026",
    readTime: "8 min read",
    tags: ["CSS", "Grid", "Layout", "Responsive"]
  },
  {
    id: 3,
    title: "JavaScript ES6 Features Every Developer Should Know",
    excerpt: "Explore the essential ES6 features that will make your JavaScript code cleaner, more efficient, and more modern.",
    content: `
      <p>ES6 (ECMAScript 2015) brought revolutionary changes to JavaScript. These features have become standard practice in modern JavaScript development.</p>

      <h2>Let and Const</h2>
      <p>Gone are the days of var. Let and const provide block-scoped variables with clearer semantics.</p>

      <h2>Arrow Functions</h2>
      <p>Arrow functions provide a concise syntax for writing functions and have lexical 'this' binding.</p>

      <h2>Destructuring</h2>
      <p>Extract values from arrays and objects with elegant syntax that reduces boilerplate code.</p>

      <blockquote>"ES6 didn't just add features to JavaScript; it transformed how we think about writing JavaScript."</blockquote>
    `,
    category: "JavaScript",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800",
    author: "Mike Johnson",
    authorAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
    date: "April 3, 2026",
    readTime: "6 min read",
    tags: ["JavaScript", "ES6", "Programming"]
  },
  {
    id: 4,
    title: "The Art of Clean Code: Writing Maintainable JavaScript",
    excerpt: "Learn principles and practices for writing clean, readable, and maintainable JavaScript code that your future self will thank you for.",
    content: `
      <p>Clean code is not just about making code work; it's about making code that others can understand and maintain. Here are the key principles.</p>

      <h2>Meaningful Names</h2>
      <p>Use descriptive names that reveal intent. A good name tells you why something exists and how it should be used.</p>

      <h2>Small Functions</h2>
      <p>Functions should do one thing and do it well. If you can't describe what a function does without using 'and', it's probably too complex.</p>

      <h2>Comments as Code Smells</h2>
      <p>Good code is self-documenting. Comments often indicate that the code itself isn't clear enough.</p>
    `,
    category: "Best Practices",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    author: "Emily Chen",
    authorAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
    date: "April 2, 2026",
    readTime: "7 min read",
    tags: ["JavaScript", "Clean Code", "Best Practices"]
  },
  {
    id: 5,
    title: "Responsive Design Principles for Modern Websites",
    excerpt: "Master the fundamentals of responsive web design and create websites that look great on any device, from mobile phones to desktops.",
    content: `
      <p>Responsive design is no longer optional; it's essential. With users accessing websites from a variety of devices, your site needs to work everywhere.</p>

      <h2>Mobile-First Approach</h2>
      <p>Start designing for mobile devices first, then progressively enhance for larger screens. This approach ensures your core content is accessible to everyone.</p>

      <h2>Fluid Grids</h2>
      <p>Use relative units like percentages and viewport units instead of fixed pixels. This allows your layout to adapt to any screen size.</p>

      <h2>Media Queries</h2>
      <p>CSS media queries allow you to apply different styles based on device characteristics. Use them strategically to enhance your design at different breakpoints.</p>
    `,
    category: "Design",
    image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=800",
    author: "Alex Turner",
    authorAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
    date: "April 1, 2026",
    readTime: "5 min read",
    tags: ["Responsive", "Mobile", "Design", "CSS"]
  },
  {
    id: 6,
    title: "Introduction to API Integration in JavaScript",
    excerpt: "Learn how to fetch data from APIs and integrate it into your web applications using modern JavaScript techniques.",
    content: `
      <p>APIs are the backbone of modern web applications. Understanding how to work with them is essential for any JavaScript developer.</p>

      <h2>What is an API?</h2>
      <p>An API (Application Programming Interface) allows different software applications to communicate with each other.</p>

      <h2>Fetch API</h2>
      <p>The Fetch API provides a modern interface for making HTTP requests. It's more powerful and flexible than the old XMLHttpRequest.</p>

      <h2>Async/Await</h2>
      <p>Async/await makes asynchronous code look and behave like synchronous code, making it easier to read and understand.</p>
    `,
    category: "JavaScript",
    image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?w=800",
    author: "Lisa Wang",
    authorAvatar: "https://randomuser.me/api/portraits/women/6.jpg",
    date: "March 30, 2026",
    readTime: "6 min read",
    tags: ["JavaScript", "API", "Fetch", "Async"]
  },
  {
    id: 7,
    title: "Building Accessible Web Applications",
    excerpt: "Accessibility should be a priority for every developer. Learn how to make your websites usable by everyone, including people with disabilities.",
    content: `
      <p>Web accessibility means designing and developing websites that people with disabilities can use. It's not just good practice; it's often a legal requirement.</p>

      <h2>Semantic HTML</h2>
      <p>Using the right HTML elements for their intended purpose helps screen readers understand your content structure.</p>

      <h2>Keyboard Navigation</h2>
      <p>Not everyone uses a mouse. Ensure your website can be fully navigated using only a keyboard.</p>

      <h2>Color Contrast</h2>
      <p>Ensure sufficient contrast between text and background colors for users with visual impairments.</p>
    `,
    category: "Accessibility",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=800",
    author: "David Brown",
    authorAvatar: "https://randomuser.me/api/portraits/men/7.jpg",
    date: "March 28, 2026",
    readTime: "8 min read",
    tags: ["Accessibility", "A11y", "HTML", "UX"]
  },
  {
    id: 8,
    title: "Git and GitHub for Beginners",
    excerpt: "Version control is essential for modern development. Learn the basics of Git and GitHub to manage your code effectively.",
    content: `
      <p>Git is the most popular version control system, and GitHub is the platform where developers share and collaborate on code.</p>

      <h2>Why Version Control?</h2>
      <p>Version control tracks changes to your code, allows you to revert to previous states, and enables collaboration.</p>

      <h2>Basic Git Commands</h2>
      <p>Learn the essential commands: git init, git add, git commit, git push, and git pull.</p>

      <h2>Branching and Merging</h2>
      <p>Branches allow you to work on features in isolation. Merging brings those changes back together.</p>
    `,
    category: "Tools",
    image: "https://images.unsplash.com/photo-1607799275518-d58665d099db?w=800",
    author: "Chris Wilson",
    authorAvatar: "https://randomuser.me/api/portraits/men/8.jpg",
    date: "March 25, 2026",
    readTime: "7 min read",
    tags: ["Git", "GitHub", "Version Control", "Tools"]
  },
  {
    id: 9,
    title: "Understanding the CSS Box Model",
    excerpt: "The box model is fundamental to understanding how CSS works. Master it to create precise layouts and spacing.",
    content: `
      <p>Every element in CSS is a box. Understanding how these boxes work is crucial for creating accurate layouts.</p>

      <h2>The Four Layers</h2>
      <p>Content, padding, border, and margin - these four layers make up every element's box.</p>

      <h2>Box-Sizing</h2>
      <p>The box-sizing property determines whether padding and border are included in the element's width and height.</p>
    `,
    category: "CSS",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
    author: "Sarah Smith",
    authorAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
    date: "March 22, 2026",
    readTime: "4 min read",
    tags: ["CSS", "Box Model", "Layout"]
  },
  {
    id: 10,
    title: "Web Performance Optimization Tips",
    excerpt: "Speed matters. Learn practical techniques to make your websites load faster and provide a better user experience.",
    content: `
      <p>Users expect websites to load quickly. A slow website leads to higher bounce rates and lower conversions.</p>

      <h2>Image Optimization</h2>
      <p>Images are often the largest assets. Compress them, use appropriate formats, and implement lazy loading.</p>

      <h2>Minification</h2>
      <p>Remove unnecessary characters from your code to reduce file sizes without changing functionality.</p>

      <h2>Caching</h2>
      <p>Leverage browser caching to store resources locally, reducing load times for returning visitors.</p>
    `,
    category: "Performance",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    author: "John Doe",
    authorAvatar: "https://randomuser.me/api/portraits/men/1.jpg",
    date: "March 20, 2026",
    readTime: "6 min read",
    tags: ["Performance", "Optimization", "Speed"]
  },
  {
    id: 11,
    title: "CSS Animations and Transitions",
    excerpt: "Bring your websites to life with smooth animations and transitions. Learn how to create engaging visual effects with pure CSS.",
    content: `
      <p>Animations can enhance user experience by providing visual feedback and making interfaces feel more dynamic and polished.</p>

      <h2>Transitions vs Animations</h2>
      <p>Transitions are simpler and trigger on state changes. Animations offer more control with keyframes.</p>

      <h2>Performance Considerations</h2>
      <p>Animate only properties that don't trigger layout changes. Stick to transform and opacity for best performance.</p>
    `,
    category: "CSS",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
    author: "Emily Chen",
    authorAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
    date: "March 18, 2026",
    readTime: "5 min read",
    tags: ["CSS", "Animation", "Transitions", "UI"]
  },
  {
    id: 12,
    title: "Debugging JavaScript Like a Pro",
    excerpt: "Master the art of debugging with these essential techniques and tools. Stop guessing and start solving problems efficiently.",
    content: `
      <p>Debugging is a critical skill for every developer. Knowing how to efficiently find and fix bugs will save you countless hours.</p>

      <h2>Browser DevTools</h2>
      <p>Modern browsers come with powerful developer tools. Learn to use breakpoints, watch expressions, and the console effectively.</p>

      <h2>Console Methods</h2>
      <p>Beyond console.log, there are console.error, console.warn, console.table, and more for different situations.</p>
    `,
    category: "JavaScript",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    author: "Mike Johnson",
    authorAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
    date: "March 15, 2026",
    readTime: "7 min read",
    tags: ["JavaScript", "Debugging", "DevTools"]
  }
];

// ========================================
// DOM ELEMENTS
// ========================================

const navbar = document.querySelector('.navbar');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navbarMenu = document.querySelector('.navbar-menu');
const themeToggle = document.querySelector('.theme-toggle');
const scrollBtn = document.querySelector('.scroll-top');

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initScrollToTop();
  initBlogCards();
  initSearch();
  initForms();
  initAuth();
  updateAuthUI();
});

// ========================================
// THEME MANAGEMENT
// ========================================

function initTheme() {
  // Check for saved theme preference or default to light mode
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const icon = themeToggle?.querySelector('.theme-toggle-icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// ========================================
// NAVBAR & MOBILE MENU
// ========================================

function initNavbar() {
  // Mobile menu toggle
  mobileMenuToggle?.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navbarMenu?.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuToggle?.classList.remove('active');
      navbarMenu?.classList.remove('active');
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbarMenu?.contains(e.target) && !mobileMenuToggle?.contains(e.target)) {
      mobileMenuToggle?.classList.remove('active');
      navbarMenu?.classList.remove('active');
    }
  });

  // Add scrolled class to navbar on scroll
  window.addEventListener('scroll', handleScroll);
}

function handleScroll() {
  // Navbar scroll effect
  if (window.scrollY > 50) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }

  // Scroll to top button visibility
  if (scrollBtn) {
    if (window.scrollY > 500) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }
}

// ========================================
// SCROLL TO TOP
// ========================================

function initScrollToTop() {
  scrollBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ========================================
// BLOG CARDS RENDERING
// ========================================

function initBlogCards() {
  renderBlogPosts();
}

function renderBlogPosts(postsToRender = blogPosts, containerSelector = '.blogs-grid') {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = '';

  postsToRender.forEach(post => {
    const card = createBlogCard(post);
    container.appendChild(card);
  });
}

function createBlogCard(post) {
  const card = document.createElement('article');
  card.className = 'blog-card';
  card.setAttribute('data-category', post.category.toLowerCase());
  card.setAttribute('data-title', post.title.toLowerCase());

  card.innerHTML = `
    <div class="blog-card-image">
      <img src="${post.image}" alt="${post.title}" loading="lazy">
      <span class="blog-card-category">${post.category}</span>
    </div>
    <div class="blog-card-content">
      <div class="blog-card-meta">
        <span class="blog-card-author">
          <img src="${post.authorAvatar}" alt="${post.author}">
          ${post.author}
        </span>
        <span>${post.date}</span>
      </div>
      <h3 class="blog-card-title">${post.title}</h3>
      <p class="blog-card-excerpt">${post.excerpt}</p>
      <div class="blog-card-footer">
        <span class="blog-card-read">
          Read More <span>→</span>
        </span>
        <span class="blog-card-time">${post.readTime}</span>
      </div>
    </div>
  `;

  // Add click event to navigate to post page
  card.addEventListener('click', () => {
    window.location.href = `post.html?id=${post.id}`;
  });

  return card;
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================

function initSearch() {
  const searchInput = document.querySelector('.blogs-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    filterBlogs(searchTerm);
  });
}

function filterBlogs(searchTerm) {
  const container = document.querySelector('.blogs-grid');
  if (!container) return;

  const cards = container.querySelectorAll('.blog-card');

  cards.forEach(card => {
    const title = card.getAttribute('data-title');
    const category = card.getAttribute('data-category');

    if (title.includes(searchTerm) || category.includes(searchTerm)) {
      card.style.display = 'block';
      card.style.animation = 'fadeInUp 0.3s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

// ========================================
// LOAD MORE FUNCTIONALITY
// ========================================

let displayedPosts = 6;

function loadMorePosts() {
  const container = document.querySelector('.blogs-grid');
  const loadMoreBtn = document.querySelector('.load-more-btn');

  if (!container || !loadMoreBtn) return;

  displayedPosts += 6;
  const postsToShow = blogPosts.slice(0, displayedPosts);

  // Clear and re-render
  container.innerHTML = '';
  postsToShow.forEach(post => {
    const card = createBlogCard(post);
    container.appendChild(card);
  });

  // Hide button if all posts shown
  if (displayedPosts >= blogPosts.length) {
    loadMoreBtn.style.display = 'none';
  }
}

// ========================================
// FORM VALIDATION
// ========================================

function initForms() {
  initContactForm();
  initNewsletterForm();
  initAuthForms();
}

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate name
    const nameGroup = form.querySelector('.name-group');
    const nameInput = form.querySelector('#name');
    if (!nameInput.value.trim()) {
      nameGroup?.classList.add('error');
      isValid = false;
    } else {
      nameGroup?.classList.remove('error');
    }

    // Validate email
    const emailGroup = form.querySelector('.email-group');
    const emailInput = form.querySelector('#email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
      emailGroup?.classList.add('error');
      isValid = false;
    } else {
      emailGroup?.classList.remove('error');
    }

    // Validate message
    const messageGroup = form.querySelector('.message-group');
    const messageInput = form.querySelector('#message');
    if (!messageInput.value.trim()) {
      messageGroup?.classList.add('error');
      isValid = false;
    } else {
      messageGroup?.classList.remove('error');
    }

    if (isValid) {
      showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
      form.reset();
    }
  });

  // Remove error on input
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.closest('.form-group')?.classList.remove('error');
    });
  });
}

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailInput = form.querySelector('.newsletter-input');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    showToast('Thank you for subscribing!', 'success');
    form.reset();
  });
}

function initAuthForms() {
  // Login form
  const loginForm = document.querySelector('.login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // Signup form
  const signupForm = document.querySelector('.signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }
}

function handleLogin(e) {
  e.preventDefault();

  const form = e.target;
  let isValid = true;

  // Validate email
  const emailGroup = form.querySelector('.email-group');
  const emailInput = form.querySelector('#email');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
    emailGroup?.classList.add('error');
    isValid = false;
  } else {
    emailGroup?.classList.remove('error');
  }

  // Validate password
  const passwordGroup = form.querySelector('.password-group');
  const passwordInput = form.querySelector('#password');
  if (!passwordInput.value.trim()) {
    passwordGroup?.classList.add('error');
    isValid = false;
  } else {
    passwordGroup?.classList.remove('error');
  }

  if (isValid) {
    // Store user in localStorage
    const user = {
      email: emailInput.value,
      name: emailInput.value.split('@')[0]
    };
    localStorage.setItem('currentUser', JSON.stringify(user));

    showToast('Login successful!', 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }

  // Remove error on input
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
      input.closest('.form-group')?.classList.remove('error');
    });
  });
}

function handleSignup(e) {
  e.preventDefault();

  const form = e.target;
  let isValid = true;

  // Validate name
  const nameGroup = form.querySelector('.name-group');
  const nameInput = form.querySelector('#name');
  if (!nameInput.value.trim()) {
    nameGroup?.classList.add('error');
    isValid = false;
  } else {
    nameGroup?.classList.remove('error');
  }

  // Validate email
  const emailGroup = form.querySelector('.email-group');
  const emailInput = form.querySelector('#email');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
    emailGroup?.classList.add('error');
    isValid = false;
  } else {
    emailGroup?.classList.remove('error');
  }

  // Validate password
  const passwordGroup = form.querySelector('.password-group');
  const passwordInput = form.querySelector('#password');
  if (!passwordInput.value.trim() || passwordInput.value.length < 6) {
    passwordGroup?.classList.add('error');
    isValid = false;
  } else {
    passwordGroup?.classList.remove('error');
  }

  if (isValid) {
    // Store user in localStorage
    const user = {
      email: emailInput.value,
      name: nameInput.value
    };
    localStorage.setItem('currentUser', JSON.stringify(user));

    showToast('Account created successfully!', 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }

  // Remove error on input
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
      input.closest('.form-group')?.classList.remove('error');
    });
  });
}

// ========================================
// AUTHENTICATION UI
// ========================================

function initAuth() {
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
}

function updateAuthUI() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const loginLinks = document.querySelectorAll('.auth-link');
  const logoutLinks = document.querySelectorAll('.logout-link');

  if (currentUser) {
    loginLinks.forEach(link => {
      link.textContent = currentUser.name;
      link.href = '#';
    });
    logoutLinks.forEach(link => {
      link.style.display = 'block';
    });
  } else {
    loginLinks.forEach(link => {
      link.textContent = 'Login';
      link.href = 'login.html';
    });
    logoutLinks.forEach(link => {
      link.style.display = 'none';
    });
  }
}

function handleLogout(e) {
  e.preventDefault();
  localStorage.removeItem('currentUser');
  showToast('Logged out successfully!', 'success');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(message, type = 'success') {
  // Remove existing toast if any
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✓' : '✕'}</span>
    <span class="toast-message">${message}</span>
  `;

  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ========================================
// SINGLE POST PAGE
// ========================================

function loadSinglePost() {
  const urlParams = new URLSearchParams(window.location.search);
  const postId = parseInt(urlParams.get('id'));

  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    window.location.href = 'blogs.html';
    return null;
  }

  // Update page content
  const postCategory = document.querySelector('.post-category');
  const postTitle = document.querySelector('.post-title');
  const postMeta = document.querySelector('.post-meta');
  const postCover = document.querySelector('.post-cover');
  const postContent = document.querySelector('.post-content');
  const postTags = document.querySelector('.post-tags');
  const relatedPosts = document.querySelector('.related-posts-grid');

  if (postCategory) postCategory.textContent = post.category;
  if (postTitle) postTitle.textContent = post.title;

  if (postMeta) {
    postMeta.innerHTML = `
      <span class="post-meta-item">
        <img src="${post.authorAvatar}" alt="${post.author}" style="width: 24px; height: 24px; border-radius: 50%;">
        ${post.author}
      </span>
      <span class="post-meta-item">📅 ${post.date}</span>
      <span class="post-meta-item">⏱️ ${post.readTime}</span>
    `;
  }

  if (postCover) postCover.src = post.image;
  if (postContent) postContent.innerHTML = post.content;

  if (postTags) {
    postTags.innerHTML = post.tags.map(tag =>
      `<span class="post-tag">#${tag}</span>`
    ).join('');
  }

  // Load related posts
  if (relatedPosts) {
    const related = blogPosts
      .filter(p => p.id !== post.id && p.category === post.category)
      .slice(0, 3);

    if (related.length === 0) {
      // If no posts in same category, get random ones
      blogPosts.filter(p => p.id !== post.id).slice(0, 3);
    }

    related.forEach(p => {
      const card = createBlogCard(p);
      relatedPosts.appendChild(card);
    });
  }

  return post;
}

// ========================================
// CATEGORY FILTERING
// ========================================

function filterByCategory(category) {
  const container = document.querySelector('.blogs-grid');
  if (!container) return;

  const filtered = blogPosts.filter(post =>
    post.category.toLowerCase() === category.toLowerCase()
  );

  container.innerHTML = '';
  filtered.forEach(post => {
    const card = createBlogCard(post);
    container.appendChild(card);
  });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format date
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

// Debounce function for search
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('currentUser') !== null;
}

// Get current user
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}
