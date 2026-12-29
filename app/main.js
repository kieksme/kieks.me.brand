// Import CSS for Vite processing
import './styles.css';

// Theme toggle. The saved theme is applied in components/navigation.html, before the first paint.
document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
        // Storage is blocked: the choice only lasts for this page view
    }
});
