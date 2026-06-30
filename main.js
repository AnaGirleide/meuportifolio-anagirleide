document.addEventListener('DOMContentLoaded', () => {
    // --- Controle do Menu Responsivo ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-menu');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Controle de Tema (Claro/Escuro) ---
    const themeBtn = document.getElementById('theme-btn');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Aplica o tema salvo ao inicializar
    document.documentElement.setAttribute('data-theme', currentTheme);
    atualizarBotaoTema(currentTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            let newTheme = theme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            atualizarBotaoTema(newTheme);
        });
    }

    function atualizarBotaoTema(theme) {
        if (themeBtn) {
            themeBtn.textContent = theme === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Escuro';
        }
    }
});