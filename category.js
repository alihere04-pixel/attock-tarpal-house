// Products dropdown
document.addEventListener('DOMContentLoaded', function() {
    var toggle = document.getElementById('productsDropdownToggle');
    var menu = document.getElementById('productsDropdownMenu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', function(e) {
        e.preventDefault();
        menu.classList.toggle('open');
    });
    document.addEventListener('click', function(e) {
        if (!toggle.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('open');
        }
    });
});
