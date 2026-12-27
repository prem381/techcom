(() => {
    const headerSelector = '#ast-mobile-header';
    const triggerSelector = `${headerSelector} .menu-toggle.main-header-menu-toggle`;
    const submenuToggleSelector = `${headerSelector} .main-header-bar-navigation .ast-menu-toggle`;

    const closeMenu = (restoreFocus = false) => {
        const trigger = document.querySelector(triggerSelector);
        if (!trigger) {
            return;
        }

        document.body.classList.remove('ast-main-header-nav-open');
        trigger.classList.remove('toggled');
        trigger.setAttribute('aria-expanded', 'false');

        document.querySelectorAll(submenuToggleSelector).forEach((toggle) => {
            const menuItem = toggle.closest('.menu-item-has-children');
            toggle.setAttribute('aria-expanded', 'false');
            menuItem?.classList.remove('ast-submenu-expanded');
            menuItem?.querySelector(':scope > .menu-link')?.setAttribute('aria-expanded', 'false');
        });

        if (restoreFocus) {
            trigger.focus();
        }
    };

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const trigger = event.target.closest(triggerSelector);
        if (trigger) {
            const shouldOpen = trigger.getAttribute('aria-expanded') !== 'true';
            document.body.classList.toggle('ast-main-header-nav-open', shouldOpen);
            trigger.classList.toggle('toggled', shouldOpen);
            trigger.setAttribute('aria-expanded', String(shouldOpen));
            return;
        }

        const submenuToggle = event.target.closest(submenuToggleSelector);
        if (submenuToggle) {
            const menuItem = submenuToggle.closest('.menu-item-has-children');
            if (!menuItem) {
                return;
            }

            const shouldExpand = !menuItem.classList.contains('ast-submenu-expanded');
            menuItem.classList.toggle('ast-submenu-expanded', shouldExpand);
            submenuToggle.setAttribute('aria-expanded', String(shouldExpand));
            menuItem.querySelector(':scope > .menu-link')?.setAttribute('aria-expanded', String(shouldExpand));
            return;
        }

        if (event.target.closest('#ast-mobile-site-navigation a')) {
            closeMenu();
            return;
        }

        if (!event.target.closest(headerSelector)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && document.body.classList.contains('ast-main-header-nav-open')) {
            closeMenu(true);
        }
    });
})();
