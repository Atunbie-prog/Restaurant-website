
/* ── HAMBURGER / SIDEBAR TOGGLE ── */
function toggleMenu() {
    const sidebar  = document.getElementById('sidebar');
    const overlay  = document.getElementById('sidebarOverlay');
    const burger   = document.getElementById('hamburger');
    const isOpen   = sidebar.classList.contains('open');
 
    if (isOpen) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        burger.classList.remove('open');
        document.body.style.overflow = '';
    } else {
        sidebar.classList.add('open');
        overlay.classList.add('active');
        burger.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}
 
function showSideBar() { toggleMenu(); }
function hideSideBar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
    document.getElementById('hamburger').classList.remove('open');
    document.body.style.overflow = '';
}
 