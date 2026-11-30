
/**
 * custom.js
 * TYPO3 13 / 14 <-> AIOA theme synchronization.
 *
 * Runs inside the TYPO3 module iframe.
 */
(function (window, document) {
    'use strict';

    const AIOA_MESSAGE = 'AIOA_THEME_CHANGE';
    const TYPO3_MESSAGE = 'TYPO3_THEME_CHANGE';

    let lastTheme = null;
    let updatingFromAioa = false;
    let observer = null;

    /**
     * Get the AIOA iframe.
     */
    function getAioaIframe() {
        return document.querySelector(
            '#aioa-settings-iframe'
        ) || document.querySelector(
            'iframe[src*="typo3.skynettechnologies.us"]'
        );
    }

    /**
     * Get TYPO3 backend document.
     */
    function getBackendDocument() {
        try {
            return window.top.document;
        } catch (error) {
            console.warn('TYPO3 backend document is inaccessible.');
            return null;
        }
    }

    /**
     * Get TYPO3 backend root.
     */
    function getBackendRoot() {
        const backendDocument = getBackendDocument();

        return backendDocument
            ? backendDocument.documentElement
            : null;
    }

    /**
     * Read TYPO3 theme.
     */
    function getTypo3Theme() {
        const root = getBackendRoot();

        if (!root) {
            return 'light';
        }

        const theme = root.getAttribute('data-color-scheme');

        if (['dark', 'light', 'auto'].includes(theme)) {
            return theme;
        }

        return 'light';
    }

    /**
     * Resolve auto theme.
     */
    function resolveTheme(theme) {
        if (theme === 'auto') {
            return window.matchMedia(
                '(prefers-color-scheme: dark)'
            ).matches ? 'dark' : 'light';
        }

        return theme;
    }

    /**
     * Send TYPO3 theme to AIOA.
     */
    function sendThemeToAioa(theme) {
        const iframe = getAioaIframe();

        if (!iframe || !iframe.contentWindow) {
            return;
        }

        let targetOrigin;

        try {
            targetOrigin = new URL(iframe.src).origin;
        } catch (error) {
            console.error('Invalid AIOA iframe URL.');
            return;
        }

        const resolvedTheme = resolveTheme(theme);

        iframe.contentWindow.postMessage(
            {
                type: TYPO3_MESSAGE,
                theme: resolvedTheme
            },
            targetOrigin
        );

        console.log('TYPO3 theme sent to AIOA:', resolvedTheme);
    }

    /**
     * Find TYPO3 theme button.
     */
    function getTypo3ThemeButton() {
        const backendDocument = getBackendDocument();

        if (!backendDocument) {
            return null;
        }

        return backendDocument.querySelector(
            'button[title*="Toggle color scheme"]'
        );
    }

    /**
     * Change TYPO3 theme.
     *
     * TYPO3 theme button may cycle through:
     * light -> dark -> auto.
     *
     * Do not blindly click repeatedly.
     */
    function applyTypo3Theme(requestedTheme) {
        if (!['dark', 'light'].includes(requestedTheme)) {
            return;
        }

        const currentTheme = getTypo3Theme();

        if (currentTheme === requestedTheme) {
            return;
        }

        const button = getTypo3ThemeButton();

        if (!button) {
            console.warn('TYPO3 theme button not found.');
            return;
        }

        console.log(
            'Requested TYPO3 theme:',
            requestedTheme,
            'Current theme:',
            currentTheme
        );

        updatingFromAioa = true;

        button.click();

        // Wait for TYPO3 to update its theme.
        setTimeout(function () {
            const updatedTheme = getTypo3Theme();

            if (updatedTheme !== requestedTheme) {
                console.warn(
                    'TYPO3 theme did not reach requested mode.',
                    updatedTheme
                );
            }

            updatingFromAioa = false;

            lastTheme = updatedTheme;

            sendThemeToAioa(updatedTheme);

        }, 300);
    }

    /**
     * Receive AIOA theme changes.
     */
    window.addEventListener('message', function (event) {

        const iframe = getAioaIframe();

        if (!iframe || event.source !== iframe.contentWindow) {
            return;
        }

        let expectedOrigin;

        try {
            expectedOrigin = new URL(iframe.src).origin;
        } catch (error) {
            return;
        }

        if (event.origin !== expectedOrigin) {
            return;
        }

        const data = event.data;

        if (
            !data ||
            data.type !== AIOA_MESSAGE ||
            !['dark', 'light'].includes(data.theme)
        ) {
            return;
        }

        console.log('AIOA theme received:', data.theme);

        applyTypo3Theme(data.theme);
    });

    /**
     * Observe TYPO3 theme changes.
     */
    function observeTypo3Theme() {
        const root = getBackendRoot();

        if (!root) {
            return;
        }

        if (observer) {
            observer.disconnect();
        }

        observer = new MutationObserver(function () {

            const theme = getTypo3Theme();

            if (theme === lastTheme) {
                return;
            }

            lastTheme = theme;

            console.log('TYPO3 theme changed:', theme);

            if (!updatingFromAioa) {
                sendThemeToAioa(theme);
            }
        });

        observer.observe(root, {
            attributes: true,
            attributeFilter: ['data-color-scheme']
        });
    }

    /**
     * Initialize.
     */
    function initializeThemeSync() {

        const iframe = getAioaIframe();

        lastTheme = getTypo3Theme();

        observeTypo3Theme();

        if (iframe) {
            iframe.addEventListener('load', function () {
                lastTheme = getTypo3Theme();
                sendThemeToAioa(lastTheme);
            });

            sendThemeToAioa(lastTheme);
        }

        console.log('TYPO3 theme synchronization initialized.');
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            initializeThemeSync
        );
    } else {
        initializeThemeSync();
    }

})(window, document);
