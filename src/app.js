import { mainRecipes } from './data/mainRecipes.js';
import { fitnessRecipes } from './data/fitnessRecipes.js';
import { quickDinnerRecipes } from './data/quickDinnerRecipes.js';
import { shoppingLists } from './data/shoppingLists.js';
import { freezingGuide } from './data/freezingGuide.js';

// Unir todas las recetas en un solo arreglo plano para búsqueda y enrutamiento
const recipes = [...mainRecipes, ...fitnessRecipes, ...quickDinnerRecipes];

// Configuración de despliegue futuro y soporte
const APP_BASE_URL = "";
const SUPPORT_WHATSAPP_URL = "https://wa.me/5548991220798?text=Hola%2C%20necesito%20ayuda%20con%20mi%20acceso%20a%20las%2090%20Recetas%20F%C3%A1ciles%20con%20Carne%20Molida.";

// Metadata estática de los 5 módulos para el Dashboard
const modules = [
  {
    id: 1,
    slug: "90-recetas-carne-molida",
    title: "90 Recetas con Carne Molida",
    badge: "Principal",
    description: "El recetario completo con 90 preparaciones deliciosas, prácticas y organizadas por capítulos para facilitar tu día a día.",
    contentCount: "90 recetas",
    buttonText: "Ver recetas",
    image: "assets/recipes/modulo-principal.webp"
  },
  {
    id: 2,
    slug: "20-recetas-fitness",
    title: "20 Recetas Fitness",
    badge: "Bono",
    description: "Platos ligeros, bajos en carbohidratos (low-carb) y altos en proteína, perfectos para mantenerte en forma sin perder sabor.",
    contentCount: "20 recetas",
    buttonText: "Ver recetas",
    image: "assets/recipes/bono-fitness.webp"
  },
  {
    id: 3,
    slug: "10-cenas-en-menos-de-20-minutos",
    title: "10 Cenas en Menos de 20 Minutos",
    badge: "Bono",
    description: "Recetas prácticas, rápidas y deliciosas para preparar cenas espectaculares en tiempo récord después de un día ocupado.",
    contentCount: "10 recetas",
    buttonText: "Ver recetas",
    image: "assets/recipes/bono-cenas.webp"
  },
  {
    id: 4,
    slug: "lista-semanal-compras",
    title: "Lista Semanal de Compras",
    badge: "Bono",
    description: "Listas interactivas listas para el supermercado. Organizadas de forma práctica para que no olvides ningún ingrediente.",
    contentCount: "8 listas",
    buttonText: "Abrir listas",
    image: "assets/recipes/bono-compras.webp"
  },
  {
    id: 5,
    slug: "congelar-y-recalentar",
    title: "Guía para Congelar y Recalentar",
    badge: "Bono",
    description: "Aprende el paso a paso profesional para congelar tus preparaciones y recalentarlas conservando todo su sabor y jugosidad.",
    contentCount: "1 guía completa",
    buttonText: "Leer guía",
    image: "assets/recipes/bono-congelar.webp"
  }
];

// Helper para mapear nombres de íconos a SVGs del manual de congelado
function getIconSvg(iconName) {
  const icons = {
    BookOpen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    Layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polygon points="2 17 12 22 22 17"></polygon><polygon points="2 12 12 17 22 12"></polygon></svg>`,
    CheckCircle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    ShieldCheck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 11 11 13 15 9"></polyline></svg>`,
    Package: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><polygon points="12 22.08 12 12 3 6.92 3 17.08 12 22.08"></polygon><polygon points="12 22.08 21 17.08 21 6.92 12 12 12 22.08"></polygon><polygon points="12 12 21 6.92 12 2 3 6.92 12 12"></polygon><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    Tag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
    Clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    Thermometer: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>`,
    Flame: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`,
    Utensils: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    Zap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    AlertTriangle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    Lightbulb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .5 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><line x1="9" y1="18" x2="15" y2="18"></line><line x1="10" y1="22" x2="14" y2="22"></line></svg>`
  };
  return icons[iconName] || '';
}

// Iniciar la aplicación
document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('hashchange', router);
  router(); // Enrutamiento inicial
});

// Enrutador de la SPA
function router() {
  const hash = window.location.hash || '#/acceso';
  
  // Protección de Rutas
  const isLogged = localStorage.getItem('member_logged') === 'true';
  
  if (hash.startsWith('#/mi-area') && !isLogged) {
    window.location.hash = '#/acceso';
    return;
  }
  
  if (hash === '#/acceso' && isLogged) {
    window.location.hash = '#/mi-area';
    return;
  }

  // Emparejar Rutas
  if (hash === '#/' || hash === '#/acceso') {
    renderLogin();
  } else if (hash === '#/mi-area') {
    renderDashboard();
  } else if (hash === '#/mi-area/modulo/lista-semanal-compras') {
    renderShoppingList();
  } else if (hash === '#/mi-area/modulo/congelar-y-recalentar') {
    renderFreezingGuide();
  } else if (hash.startsWith('#/mi-area/modulo/')) {
    const slug = hash.replace('#/mi-area/modulo/', '');
    renderModule(slug);
  } else if (hash.startsWith('#/mi-area/receta/')) {
    const slug = hash.replace('#/mi-area/receta/', '');
    renderRecipe(slug);
  } else if (hash === '#/soporte') {
    renderSupport();
  } else if (hash === '#/privacidad') {
    renderPrivacy();
  } else {
    // Redirección si la ruta no existe
    window.location.hash = isLogged ? '#/mi-area' : '#/acceso';
  }
}

// Layout con Header y Footer
function renderLayout(contentHtml, activeLink = '') {
  const isLogged = localStorage.getItem('member_logged') === 'true';

  const headerHtml = `
    <header class="main-header">
      <div class="container header-container">
        <a href="${isLogged ? '#/mi-area' : '#/acceso'}" class="logo">90 <span>Recetas</span><span class="sublogo">.</span></a>
        ${isLogged ? `
          <div class="nav-toggle" id="nav-toggle">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <nav class="nav-links" id="nav-links">
            <a href="#/mi-area" class="nav-link ${activeLink === 'mi-area' ? 'active' : ''}">Mis módulos</a>
            <a href="#/soporte" class="nav-link ${activeLink === 'soporte' ? 'active' : ''}">Soporte</a>
            <button class="btn-logout" id="logout-button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              Cerrar sesión
            </button>
          </nav>
        ` : ''}
      </div>
    </header>
  `;

  const footerHtml = `
    <footer class="main-footer">
      <div class="container footer-content">
        <div class="footer-text">
          &copy; 2026 90 Recetas Fáciles con Carne Molida. Todos los derechos reservados.
        </div>
        <div class="footer-links">
          <a href="#/soporte">Soporte</a>
          <a href="#/privacidad">Política de Privacidad</a>
        </div>
      </div>
    </footer>
  `;

  return `
    ${headerHtml}
    <main class="main-content">
      <div class="container">
        ${contentHtml}
      </div>
    </main>
    ${footerHtml}
  `;
}

// Configurar Eventos Globales (Logout y menú móvil)
function setupGlobalEvents() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  const logoutBtn = document.getElementById('logout-button');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('member_logged');
      localStorage.removeItem('member_email');
      window.location.hash = '#/acceso';
    });
  }
}

// 1. PÁGINA: ACCESO (LOGIN)
function renderLogin() {
  const appEl = document.getElementById('app');
  appEl.innerHTML = `
    <div class="login-view">
      <div class="login-card">
        <div class="login-logo">90 <span>Recetas</span></div>
        <h2>Accede a tus recetas</h2>
        <p class="subtitle">Ingresa el correo que utilizaste en tu compra para entrar a tu área de miembros.</p>
        
        <div id="login-error-container"></div>
        
        <form id="login-form">
          <div class="form-group">
            <label for="email">Correo electrónico</label>
            <input type="email" id="email" class="input-control" placeholder="ejemplo@correo.com" required autocomplete="email">
          </div>
          <button type="submit" class="btn btn-primary">Entrar a mi área</button>
        </form>
        
        <p class="login-microcopy">Usa el mismo correo que informaste al realizar tu compra.</p>
      </div>
    </div>
  `;

  const form = document.getElementById('login-form');
  const errorContainer = document.getElementById('login-error-container');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('email').value.trim();
    
    // Validar formato básico de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailInput) {
      errorContainer.innerHTML = `<div class="login-error">Por favor, ingresa tu correo electrónico.</div>`;
      return;
    }
    
    if (!emailRegex.test(emailInput)) {
      errorContainer.innerHTML = `<div class="login-error">El formato del correo ingresado no es válido.</div>`;
      return;
    }

    // Login Exitoso (Guardar sesión y redirigir)
    localStorage.setItem('member_logged', 'true');
    localStorage.setItem('member_email', emailInput);
    window.location.hash = '#/mi-area';
  });
}

// 2. PÁGINA: DASHBOARD DE MIEMBROS
function renderDashboard() {
  const appEl = document.getElementById('app');
  const email = localStorage.getItem('member_email') || '';

  const contentHtml = `
    <div class="dashboard-welcome">
      <div class="welcome-header">
        <div class="welcome-info">
          <h2>Bienvenida</h2>
          <p>Tus recetas ya están liberadas. Elige un módulo abajo para comenzar.</p>
        </div>
        <div class="user-badge">
          Acceso con: <span>${email}</span>
        </div>
      </div>
      <div class="welcome-tip">
        <span>★</span> Guarda esta página en tus favoritos para acceder cuando quieras.
      </div>
    </div>

    <h2 class="dashboard-title">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
      Módulos del Producto
    </h2>

    <div class="modules-grid">
      ${modules.map(mod => `
        <div class="module-card">
          <div class="module-card-img-wrapper">
            <img src="${mod.image}" class="module-card-img" alt="${mod.title}" loading="lazy">
            <span class="module-badge">${mod.badge}</span>
          </div>
          <div class="module-card-body">
            <h3>${mod.title}</h3>
            <p>${mod.description}</p>
            <div class="module-card-footer">
              <div class="module-count">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                ${mod.contentCount}
              </div>
              <button class="btn-module" onclick="window.location.hash = '#/mi-area/modulo/${mod.slug}'">${mod.buttonText}</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  appEl.innerHTML = renderLayout(contentHtml, 'mi-area');
  setupGlobalEvents();
}

// 3. PÁGINA: DETALLE DE UN MÓDULO (GRID DE RECETAS CON BUSCADOR Y FILTROS)
function renderModule(moduleSlug) {
  // Redireccionar si el slug es un bono especial
  if (moduleSlug === 'lista-semanal-compras') {
    renderShoppingList();
    return;
  }
  if (moduleSlug === 'congelar-y-recalentar') {
    renderFreezingGuide();
    return;
  }

  const moduleData = modules.find(m => m.slug === moduleSlug);
  if (!moduleData) {
    window.location.hash = '#/mi-area';
    return;
  }

  // Filtrar recetas asociadas a este módulo
  const moduleRecipes = recipes.filter(r => r.moduleSlug === moduleSlug);
  
  // Extraer capítulos únicos si es el módulo principal
  const chapters = [...new Set(moduleRecipes.map(r => r.chapter))].filter(Boolean);

  let activeFilter = 'Todas';
  let activeChapter = 'Todos';
  let searchQuery = '';
  let currentPage = 1;
  const itemsPerPage = (moduleSlug === '90-recetas-carne-molida') ? 18 : 999;

  const appEl = document.getElementById('app');
  
  const contentHtml = `
    <a href="#/mi-area" class="btn-back">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
      Volver a mis módulos
    </a>
    <div class="module-header">
      <h2>${moduleData.title}</h2>
      <p>${moduleData.description}</p>
    </div>
    
    <div class="controls-bar">
      <div class="controls-row">
        <div class="search-box">
          <span class="search-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </span>
          <input type="text" id="search-input" class="search-input" placeholder="Buscar receta..." autocomplete="off">
        </div>
        ${moduleSlug === '90-recetas-carne-molida' ? `
          <div class="chapter-filter-box">
            <select id="chapter-select" class="select-control">
              <option value="Todos">Todos los capítulos</option>
              ${chapters.map(ch => `<option value="${ch}">${ch}</option>`).join('')}
            </select>
          </div>
        ` : ''}
      </div>
      <div class="filters-wrapper">
        <button class="filter-btn active" data-filter="Todas">Todas</button>
        <button class="filter-btn" data-filter="Rápidas">Rápidas</button>
        <button class="filter-btn" data-filter="Horno">Horno</button>
        <button class="filter-btn" data-filter="Sartén">Sartén</button>
        ${moduleSlug === '90-recetas-carne-molida' ? `
          <button class="filter-btn" data-filter="Fitness">Fitness</button>
        ` : ''}
      </div>
    </div>
    
    <div class="recipes-grid" id="recipes-grid"></div>
    <div class="pagination-container" id="pagination-container"></div>
  `;

  appEl.innerHTML = renderLayout(contentHtml, 'mi-area');
  setupGlobalEvents();

  const searchInput = document.getElementById('search-input');
  const chapterSelect = document.getElementById('chapter-select');
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  function updateRecipeGrid() {
    const gridEl = document.getElementById('recipes-grid');
    const pagEl = document.getElementById('pagination-container');
    if (!gridEl) return;

    let filtered = moduleRecipes;

    // 1. Filtrar por categoría
    if (activeFilter !== 'Todas') {
      filtered = filtered.filter(recipe => {
        if (activeFilter === 'Horno') {
          return recipe.category === 'Horno' || (recipe.time && recipe.time.toLowerCase().includes('horno'));
        }
        if (activeFilter === 'Sartén') {
          return recipe.category === 'Sartén';
        }
        if (activeFilter === 'Fitness') {
          return recipe.category === 'Fitness' || recipe.title.toLowerCase().includes('fit') || recipe.title.toLowerCase().includes('low carb');
        }
        if (activeFilter === 'Rápidas') {
          return recipe.category === 'Rápidas' || (recipe.time && (recipe.time.toLowerCase().includes('rápida') || recipe.time.toLowerCase().includes('20 min') || recipe.time.toLowerCase().includes('15 min') || recipe.time.toLowerCase().includes('17 min')));
        }
        return recipe.category === activeFilter;
      });
    }

    // 2. Filtrar por capítulo (del programa principal)
    if (moduleSlug === '90-recetas-carne-molida' && activeChapter !== 'Todos') {
      filtered = filtered.filter(recipe => recipe.chapter === activeChapter);
    }

    // 3. Filtrar por término de búsqueda (título e ingredientes)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(recipe => 
        recipe.title.toLowerCase().includes(query) || 
        recipe.ingredients.some(ing => ing.toLowerCase().includes(query))
      );
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="no-results">
          <h4>No se encontraron recetas</h4>
          <p>Prueba escribiendo otra palabra o cambiando el filtro seleccionado.</p>
        </div>
      `;
      pagEl.innerHTML = '';
      return;
    }

    // 4. Paginación de recetas
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (currentPage > totalPages) currentPage = Math.max(1, totalPages);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const paginatedItems = filtered.slice(startIndex, endIndex);

    gridEl.innerHTML = paginatedItems.map(recipe => `
      <div class="recipe-card" onclick="window.location.hash = '#/mi-area/receta/${recipe.slug}'">
        <div class="recipe-card-img-wrapper">
          <img src="${recipe.image}" class="recipe-card-img" alt="${recipe.title}" loading="lazy">
          <span class="recipe-category-badge">${recipe.category}</span>
        </div>
        <div class="recipe-card-body">
          <span class="recipe-card-chapter">${recipe.chapter || ''}</span>
          <h3>${recipe.title}</h3>
          <div class="recipe-meta">
            <span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 2px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              ${recipe.time.split('=')[0].trim()}
            </span>
          </div>
          <button class="btn-recipe">Ver receta</button>
        </div>
      </div>
    `).join('');

    // Pintar controles de paginación
    if (totalPages > 1) {
      let pagHtml = `
        <div class="pagination">
          <button class="btn-pag btn-pag-prev" ${currentPage === 1 ? 'disabled' : ''}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            Anterior
          </button>
          <span class="pag-info">Página <strong>${currentPage}</strong> de ${totalPages}</span>
          <button class="btn-pag btn-pag-next" ${currentPage === totalPages ? 'disabled' : ''}>
            Siguiente
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `;
      pagEl.innerHTML = pagHtml;

      // Eventos de paginación
      const prevBtn = pagEl.querySelector('.btn-pag-prev');
      const nextBtn = pagEl.querySelector('.btn-pag-next');

      if (prevBtn && currentPage > 1) {
        prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          currentPage--;
          updateRecipeGrid();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      if (nextBtn && currentPage < totalPages) {
        nextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          currentPage++;
          updateRecipeGrid();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    } else {
      pagEl.innerHTML = '';
    }
  }

  // Vincular eventos reactivos
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      currentPage = 1;
      updateRecipeGrid();
    });
  }

  if (chapterSelect) {
    chapterSelect.addEventListener('change', (e) => {
      activeChapter = e.target.value;
      currentPage = 1;
      updateRecipeGrid();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      activeFilter = e.target.getAttribute('data-filter');
      currentPage = 1;
      updateRecipeGrid();
    });
  });

  // Renderizado inicial
  updateRecipeGrid();
}

// 4. PÁGINA: DETALLE INDIVIDUAL DE RECETA
function renderRecipe(recipeSlug) {
  const recipe = recipes.find(r => r.slug === recipeSlug);
  if (!recipe) {
    window.location.hash = '#/mi-area';
    return;
  }

  const appEl = document.getElementById('app');

  // Encontrar la siguiente receta en el mismo módulo para navegación rápida
  const moduleRecipes = recipes.filter(r => r.moduleSlug === recipe.moduleSlug);
  const currentIndex = moduleRecipes.findIndex(r => r.slug === recipe.slug);
  const nextRecipe = moduleRecipes[(currentIndex + 1) % moduleRecipes.length];

  const contentHtml = `
    <a href="#/mi-area/modulo/${recipe.moduleSlug}" class="btn-back">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
      Volver al módulo
    </a>

    <div class="recipe-detail">
      <div class="recipe-hero">
        <img src="${recipe.image}" alt="${recipe.title}">
      </div>
      
      <div class="recipe-detail-body">
        <div class="recipe-detail-header-row">
          <span class="recipe-detail-chapter">${recipe.chapter || ''}</span>
          <span class="recipe-detail-category">${recipe.category}</span>
        </div>
        <h2>${recipe.title}</h2>
        
        <div class="recipe-time-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          <div><strong>Tiempo:</strong> ${recipe.time}</div>
        </div>

        <div class="recipe-section">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            Ingredientes
          </h3>
          <div class="ingredients-list">
            ${recipe.ingredients.map((ing, i) => `
              <label class="ingredient-item">
                <input type="checkbox" id="ing-${recipe.id}-${i}">
                <span class="ingredient-text">${ing}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="recipe-section">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Modo de Preparación
          </h3>
          <div class="steps-list">
            ${recipe.preparationSteps.map((step, index) => `
              <div class="step-item">
                <div class="step-number">${index + 1}</div>
                <div class="step-text">${step}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="recipe-nav">
          <a href="#/mi-area/modulo/${recipe.moduleSlug}" class="btn btn-secondary">Volver al módulo</a>
          <a href="#/mi-area/receta/${nextRecipe.slug}" class="btn btn-primary">
            Siguiente receta
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 4px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      </div>
    </div>
  `;

  appEl.innerHTML = renderLayout(contentHtml, 'mi-area');
  setupGlobalEvents();

  // Control interactivo de tachado para los ingredientes
  const checkboxes = document.querySelectorAll('.ingredient-item input[type="checkbox"]');
  checkboxes.forEach(chk => {
    chk.addEventListener('change', () => {
      // El CSS se encarga del tachado de manera automática al estar marcado
    });
  });
}

// 5. PÁGINA: BONO - LISTA SEMANAL DE COMPRAS (CHECKLIST PERSISTENTE CON MULTIPLES TABLAS)
function renderShoppingList() {
  const appEl = document.getElementById('app');
  let activeListIndex = 0; // Por defecto la primera lista (Lista Maestra)

  function renderListContent() {
    const activeList = shoppingLists[activeListIndex];
    const storageKeyPrefix = `shopping_list_${activeList.id}_`;

    const contentHtml = `
      <a href="#/mi-area" class="btn-back">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Volver a mis módulos
      </a>

      <div class="module-header" style="margin-bottom: 25px;">
        <h2>Lista Semanal de Compras</h2>
        <p>Organiza tus ingredientes y facilita tu semana en la cocina. Los elementos marcados quedarán guardados de forma automática.</p>
      </div>

      <div class="shopping-tabs-container">
        <!-- selector móvil -->
        <div class="shopping-dropdown-wrapper">
          <label for="list-select">Selecciona tu lista:</label>
          <select id="list-select" class="select-control list-selector-dropdown">
            ${shoppingLists.map((list, index) => `
              <option value="${index}" ${index === activeListIndex ? 'selected' : ''}>${list.title}</option>
            `).join('')}
          </select>
        </div>
        <!-- pestañas desktop -->
        <div class="shopping-tabs">
          ${shoppingLists.map((list, index) => `
            <button class="shopping-tab-btn ${index === activeListIndex ? 'active' : ''}" data-index="${index}">
              ${list.title.split(':')[0]}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="active-list-card">
        <div class="active-list-header">
          <h3>${activeList.title}</h3>
          <p>${activeList.description}</p>
        </div>
        
        <div class="checklist-grid">
          ${activeList.categories.map(cat => `
            <div class="checklist-category">
              <h4>${cat.name}</h4>
              <div class="checklist-items">
                ${cat.items.map((item, idx) => {
                  const itemId = `item_${idx}`;
                  const isChecked = localStorage.getItem(`${storageKeyPrefix}${itemId}`) === 'true';
                  return `
                    <label class="checklist-item">
                      <input type="checkbox" id="${storageKeyPrefix}${itemId}" class="checklist-item-input" ${isChecked ? 'checked' : ''}>
                      <span class="checklist-text">${item}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="list-actions">
          <button class="btn btn-secondary" id="clear-list-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
            Limpiar lista actual
          </button>
          <button class="btn btn-secondary" id="clear-all-lists-btn" style="border-color: rgba(244, 67, 54, 0.4); color: #ff7961;">
            Limpiar todas las listas
          </button>
        </div>
      </div>
    `;

    appEl.innerHTML = renderLayout(contentHtml, 'mi-area');
    setupGlobalEvents();

    // Vincular select móvil
    const listSelect = document.getElementById('list-select');
    if (listSelect) {
      listSelect.addEventListener('change', (e) => {
        activeListIndex = parseInt(e.target.value);
        renderListContent();
      });
    }

    // Vincular pestañas desktop
    const tabBtns = document.querySelectorAll('.shopping-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeListIndex = parseInt(e.currentTarget.getAttribute('data-index'));
        renderListContent();
      });
    });

    // Guardado interactivo de checkboxes en localStorage
    const inputs = document.querySelectorAll('.checklist-item-input');
    inputs.forEach(input => {
      input.addEventListener('change', (e) => {
        localStorage.setItem(e.target.id, e.target.checked ? 'true' : 'false');
      });
    });

    // Limpiar lista activa actual
    const clearBtn = document.getElementById('clear-list-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm(`¿Estás seguro de que deseas limpiar la lista "${activeList.title}"?`)) {
          inputs.forEach(input => {
            input.checked = false;
            localStorage.setItem(input.id, 'false');
          });
        }
      });
    }

    // Limpiar absolutamente todas las listas de compras
    const clearAllBtn = document.getElementById('clear-all-lists-btn');
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que deseas limpiar todas tus listas de compras guardadas?')) {
          const keysToRemove = [];
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('shopping_list_')) {
              keysToRemove.push(key);
            }
          }
          keysToRemove.forEach(k => localStorage.removeItem(k));
          renderListContent();
        }
      });
    }
  }

  renderListContent();
}

// 6. PÁGINA: BONO - GUÍA PARA CONGELAR Y RECALENTAR (ACCORDION / MENÚ LATERAL INTERACTIVO)
function renderFreezingGuide() {
  const appEl = document.getElementById('app');
  let activeGuideIndex = 0; // Índice inicial de la guía

  function renderGuideContent() {
    const activeGuide = freezingGuide[activeGuideIndex];

    const contentHtml = `
      <a href="#/mi-area" class="btn-back">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Volver a mis módulos
      </a>

      <div class="module-header" style="margin-bottom: 25px;">
        <h2>Guía para Congelar y Recalentar</h2>
        <p>Aprende las técnicas culinarias correctas para almacenar, congelar y recalentar tus preparaciones con carne molida manteniendo el sabor y la textura intactos.</p>
      </div>

      <div class="guide-container">
        <!-- Menú de navegación lateral -->
        <aside class="guide-sidebar">
          <div class="guide-sidebar-header">
            <h4>Secciones de la Guía</h4>
          </div>
          <div class="guide-menu">
            ${freezingGuide.map((item, index) => `
              <button class="guide-menu-item ${index === activeGuideIndex ? 'active' : ''}" data-index="${index}">
                <span class="guide-menu-icon">${getIconSvg(item.icon)}</span>
                <div class="guide-menu-text">
                  <span class="guide-menu-title">${item.title}</span>
                  <span class="guide-menu-badge">${item.badge}</span>
                </div>
              </button>
            `).join('')}
          </div>
          <!-- Selector móvil (reemplaza al menú en pantallas pequeñas) -->
          <div class="guide-mobile-select-wrapper">
            <select id="guide-mobile-select" class="select-control">
              ${freezingGuide.map((item, index) => `
                <option value="${index}" ${index === activeGuideIndex ? 'selected' : ''}>${item.title} (${item.badge})</option>
              `).join('')}
            </select>
          </div>
        </aside>

        <!-- Contenido activo seleccionado -->
        <article class="guide-body-card">
          <div class="guide-body-header">
            <span class="guide-body-badge">${activeGuide.badge}</span>
            <h3>${activeGuide.title}</h3>
            <p class="guide-body-summary">${activeGuide.summary}</p>
          </div>

          <div class="guide-body-sections">
            ${activeGuide.sections.map(section => {
              let secHtml = `<div class="guide-body-section">`;
              if (section.title) {
                secHtml += `<h4>${section.title}</h4>`;
              }
              if (section.text) {
                // Parseo simple de textos (Markdown simple: **negrita**, *cursiva*, saltos de línea)
                let parsedText = section.text
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em>$1</em>')
                  .replace(/\n/g, '<br>');
                secHtml += `<p>${parsedText}</p>`;
              }
              if (section.highlights) {
                secHtml += `
                  <ul class="guide-highlights-list">
                    ${section.highlights.map(h => {
                      let parsedH = h.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                      return `<li>${parsedH}</li>`;
                    }).join('')}
                  </ul>
                `;
              }
              if (section.list) {
                secHtml += `
                  <ul class="guide-bullet-list">
                    ${section.list.map(l => {
                      let parsedL = l.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                      return `<li>${parsedL}</li>`;
                    }).join('')}
                  </ul>
                `;
              }
              secHtml += `</div>`;
              return secHtml;
            }).join('')}
          </div>

          <!-- Navegación inferior rápido -->
          <div class="guide-navigation-actions">
            <button class="btn btn-secondary btn-guide-prev" ${activeGuideIndex === 0 ? 'disabled' : ''}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><polyline points="15 18 9 12 15 6"></polyline></svg>
              Anterior
            </button>
            <button class="btn btn-primary btn-guide-next" ${activeGuideIndex === freezingGuide.length - 1 ? 'disabled' : ''}>
              Siguiente Sección
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-left: 4px;"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </article>
      </div>
    `;

    appEl.innerHTML = renderLayout(contentHtml, 'mi-area');
    setupGlobalEvents();

    // Eventos de botones laterales (desktop)
    const menuItems = document.querySelectorAll('.guide-menu-item');
    menuItems.forEach(item => {
      item.addEventListener('click', (e) => {
        activeGuideIndex = parseInt(e.currentTarget.getAttribute('data-index'));
        renderGuideContent();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Evento de selector móvil
    const mobileSelect = document.getElementById('guide-mobile-select');
    if (mobileSelect) {
      mobileSelect.addEventListener('change', (e) => {
        activeGuideIndex = parseInt(e.target.value);
        renderGuideContent();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Eventos de botones inferior de navegación
    const prevBtn = document.querySelector('.btn-guide-prev');
    const nextBtn = document.querySelector('.btn-guide-next');

    if (prevBtn && activeGuideIndex > 0) {
      prevBtn.addEventListener('click', () => {
        activeGuideIndex--;
        renderGuideContent();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (nextBtn && activeGuideIndex < freezingGuide.length - 1) {
      nextBtn.addEventListener('click', () => {
        activeGuideIndex++;
        renderGuideContent();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  renderGuideContent();
}

// 7. PÁGINA: SOPORTE AL CLIENTE
function renderSupport() {
  const appEl = document.getElementById('app');

  const contentHtml = `
    <div class="support-card">
      <div class="support-icon">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      </div>
      <h2>Soporte al Cliente</h2>
      <p>¿Necesitas ayuda con tu acceso o con tus recetas? Nuestro equipo técnico y de atención al cliente puede atenderte directamente por WhatsApp para solucionar cualquier inconveniente de inmediato.</p>
      
      <a href="${SUPPORT_WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-accent" style="width: auto; display: inline-flex;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle; margin-right: 6px;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.176 5.18 0 11.534 0c3.078.001 5.973 1.2 8.148 3.374 2.176 2.175 3.373 5.07 3.372 8.148-.003 6.36-5.18 11.538-11.536 11.538-2.003-.001-3.973-.522-5.717-1.516L0 24zm6.337-3.712c1.684.999 3.359 1.528 5.185 1.529 5.424 0 9.832-4.407 9.835-9.833.001-2.629-1.022-5.1-2.882-6.959C16.657 3.165 14.193 2.14 11.538 2.14 6.115 2.14 1.706 6.547 1.703 11.974c-.001 1.942.509 3.834 1.48 5.518l-1.02 3.725 3.822-1.001c1.611.879 3.238 1.072 4.409 1.072zm11.94-7.581c-.266-.134-1.581-.78-1.821-.867-.24-.087-.415-.131-.589.134-.174.265-.672.846-.823 1.02-.151.174-.302.195-.568.062-.266-.134-1.127-.416-2.146-1.327-.789-.705-1.322-1.576-1.477-1.843-.155-.267-.017-.411.116-.544.12-.12.266-.312.4-.467.133-.156.178-.267.266-.445.089-.178.045-.334-.022-.468-.067-.134-.589-1.42-.808-1.947-.213-.515-.448-.445-.589-.452-.134-.007-.287-.008-.44-.008-.153 0-.402.058-.613.287-.211.23-.807.788-.807 1.921 0 1.134.823 2.228.938 2.383.115.155 1.62 2.474 3.926 3.47.549.237 1.06.398 1.423.514.551.176 1.052.151 1.448.092.441-.066 1.581-.647 1.802-1.27.222-.624.222-1.157.155-1.27-.067-.113-.24-.178-.506-.312z"/></svg>
        Hablar con soporte por WhatsApp
      </a>
    </div>
  `;

  appEl.innerHTML = renderLayout(contentHtml, 'soporte');
  setupGlobalEvents();
}

// 8. PÁGINA: POLÍTICA DE PRIVACIDAD
function renderPrivacy() {
  const appEl = document.getElementById('app');

  const contentHtml = `
    <div class="privacy-container">
      <h2>Política de Privacidad</h2>
      <p>Última actualización: Junio de 2026</p>
      
      <p>Bienvenido al área de miembros de <strong>"90 Recetas Fáciles con Carne Molida"</strong>. Nos tomamos muy en serio la protección y privacidad de la información de nuestros usuarios. A continuación, detallamos de manera simple y transparente el funcionamiento y recopilación de datos en nuestra plataforma.</p>

      <h3>1. Almacenamiento Local (LocalStorage)</h3>
      <p>Nuestra plataforma funciona de manera independiente y sin bases de datos tradicionales para este MVP. Para facilitar tu acceso, el sistema almacena localmente en tu navegador el correo electrónico con el que ingresas y un marcador de inicio de sesión de seguridad (<code>member_logged: true</code>).</p>
      <p>Este almacenamiento es exclusivo de tu dispositivo y sirve únicamente para mantener activa tu sesión y evitar tener que introducir tus datos cada vez que recargues la página. En ningún momento este dato es transmitido a servidores externos ni comercializado con terceros.</p>

      <h3>2. Seguridad de tus Datos</h3>
      <p>Al no recopilar contraseñas ni realizar transacciones directas en este portal, tus datos financieros y de seguridad personal se encuentran totalmente protegidos. Las compras y validaciones del producto se realizan en las plataformas de pago autorizadas que seleccionaste al realizar la transacción.</p>

      <h3>3. Cookies y Rastreadores</h3>
      <p>Este sitio web está diseñado con principios de desarrollo limpio y optimización de PageSpeed. No utilizamos cookies de rastreo de terceros, ni integraciones pesadas de análisis publicitario o píxeles intrusivos.</p>

      <h3>4. Control sobre tu Información</h3>
      <p>Tú tienes el control total sobre los datos almacenados localmente. Al hacer clic en el botón <strong>"Cerrar sesión"</strong> en la barra de navegación, el sistema borrará de manera inmediata e irreversible toda la información guardada en tu navegador (incluyendo tu correo de acceso y los estados marcados en tu lista de compras).</p>

      <h3>5. Contacto</h3>
      <p>Si tienes alguna duda o sugerencia respecto a esta declaración o el funcionamiento técnico del área de miembros, por favor contáctanos directamente a través del canal de soporte oficial habilitado por WhatsApp.</p>
      
      <div style="margin-top: 30px; text-align: center;">
        <a href="#/mi-area" class="btn btn-secondary" style="width: auto;">Volver a mi área</a>
      </div>
    </div>
  `;

  appEl.innerHTML = renderLayout(contentHtml);
  setupGlobalEvents();
}
