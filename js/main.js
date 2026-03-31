/**
 * main.js — Valeria & Asociados
 * Lógica principal: navbar, hamburger, smooth scroll, AOS init.
 */

'use strict';

/* ============================================================
   SITE_CONFIG — Datos centralizados para fácil edición
   ============================================================ */
const SITE_CONFIG = {
    whatsapp: {
        number: '5491100000000',
        message: 'Hola%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20mi%20caso.'
    },
    social: {
        instagram: 'https://instagram.com/valeriaasociados',
        facebook: 'https://facebook.com/valeriaasociados',
        linkedin: 'https://linkedin.com/company/valeriaasociados'
    }
};

/* ============================================================
   Inicialización de AOS (condicional — fallback si CDN falla)
   ============================================================ */
if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 800, offset: 100, once: true });
}

/* ============================================================
   initNavbar
   Agrega/quita la clase .scrolled al navbar al pasar 50px de scroll.
   ============================================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const SCROLL_THRESHOLD = 50;

    function onScroll() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    // Ejecutar una vez al cargar por si la página ya está scrolleada
    onScroll();
}

/* ============================================================
   initHamburger
   Toggle del menú mobile con actualización de aria-expanded.
   ============================================================ */
function initHamburger() {
    const btn = document.querySelector('.hamburger-btn');
    const menu = document.querySelector('.nav-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        btn.textContent = isOpen ? '✕' : '☰';
    });
}

/* ============================================================
   initSmoothScroll
   Smooth scroll a secciones al hacer clic en links internos.
   ============================================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });

            // Cerrar menú mobile si está abierto
            const menu = document.querySelector('.nav-menu');
            const btn = document.querySelector('.hamburger-btn');
            if (menu && menu.classList.contains('is-open')) {
                menu.classList.remove('is-open');
                if (btn) {
                    btn.setAttribute('aria-expanded', 'false');
                    btn.textContent = '☰';
                }
            }
        });
    });
}

/* ============================================================
   Punto de entrada
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initHamburger();
    initSmoothScroll();

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});
