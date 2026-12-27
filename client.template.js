/**
 * DeepSeek product switch — Client half.
 *
 * One shell, two products: the DSH titlebar and left sidebar stay in place;
 * the whale + chevron product button lives in the sidebar brand for both
 * modes. The chat side is the real chat.deepseek.com page leased into the
 * content column, so the switch feels like changing the product, not opening
 * a second application.
 */
window.__ModuleLoader__.load({
  id: 'dsh-deepseek-chat-switch',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const {
      useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore,
    } = React;
    const h = React.createElement;

    const MARK_SVG = __MARK_SVG_JSON__;
    const WORDMARK_SVG = __WORDMARK_SVG_JSON__;

    const NS = 'deepseek-chat-switch';
    const SITE = 'https://chat.deepseek.com/';
    const BOOTSTRAP_URL = 'https://chat.deepseek.com/robots.txt';
    const WORKSPACE = 'dsh-deepseek-chat';
    const AUTH_STORE = 'dsh-deepseek-chat.auth';
    const LAYOUT_STORE = 'dsh-deepseek-chat.layout';
    const BLUE = '#4D6BFE';

    let localeService = null;
    let themeService = null;
    let tr = key => key;

    /* ---------------------------------------------------------------- mode */

    function readLayout() {
      try {
        const raw = localStorage.getItem(LAYOUT_STORE);
        if (raw === null) return { mode: 'harness', webSidebarOpen: false };
        const parsed = JSON.parse(raw);
        return {
          mode: parsed !== null && parsed.mode === 'chat' ? 'chat' : 'harness',
          webSidebarOpen: parsed !== null && parsed.webSidebarOpen === true,
        };
      } catch (error) {
        return { mode: 'harness', webSidebarOpen: false };
      }
    }
    function saveLayout() {
      try {
        localStorage.setItem(LAYOUT_STORE, JSON.stringify({
          mode,
          webSidebarOpen: chatSidebarWanted,
        }));
      } catch (error) { /* layout is a convenience, not required */ }
    }

    const initialLayout = readLayout();
    let mode = initialLayout.mode;
    let chatSidebarWanted = initialLayout.webSidebarOpen;
    let restoringWebSidebar = mode === 'chat' && chatSidebarWanted;
    const modeListeners = new Set();
    let activeMenuClose = null;

    function subscribeMode(listener) {
      modeListeners.add(listener);
      return () => { modeListeners.delete(listener); };
    }
    function getMode() { return mode; }
    function setMode(next) {
      if (next !== 'chat' && next !== 'harness') return;
      if (mode === next) return;
      mode = next;
      if (mode === 'chat') {
        restoringWebSidebar = chatSidebarWanted;
        setWebSidebarOpen(chatSidebarWanted);
      } else {
        restoringWebSidebar = false;
        setWebSidebarOpen(false);
      }
      saveLayout();
      for (const listener of [...modeListeners]) listener();
    }
    function useMode() {
      return useSyncExternalStore(subscribeMode, getMode, getMode);
    }

    /* The website owns its sidebar. This flag mirrors its observable state so
       the DSH sidebar can step aside while the chat sidebar replaces it. */
    let webSidebarOpen = mode === 'chat' && chatSidebarWanted;
    const webSidebarOpenListeners = new Set();

    function subscribeWebSidebarOpen(listener) {
      webSidebarOpenListeners.add(listener);
      return () => { webSidebarOpenListeners.delete(listener); };
    }
    function getWebSidebarOpen() { return webSidebarOpen; }
    function setWebSidebarOpen(next) {
      const open = next === true;
      if (webSidebarOpen === open) return;
      webSidebarOpen = open;
      for (const listener of [...webSidebarOpenListeners]) listener();
    }
    function useWebSidebarOpen() {
      return useSyncExternalStore(subscribeWebSidebarOpen, getWebSidebarOpen, getWebSidebarOpen);
    }

    /* --------------------------------------------------------- web sidebar */
    /* The website owns its sidebar state and its own toggle button. The menu
       forwards a click to that button instead of forcing CSS, so the site's
       layout, animation and persisted choice stay intact. */

    /* --------------------------------------------------------------- login */

    function parseToken(raw) {
      if (typeof raw !== 'string' || raw === '') return '';
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.value === 'string') return parsed.value;
        if (typeof parsed === 'string') return parsed;
      } catch (error) { /* not JSON */ }
      return '';
    }
    function readAuth() {
      try {
        const raw = localStorage.getItem(AUTH_STORE);
        if (raw === null) return null;
        const parsed = JSON.parse(raw);
        if (parsed === null || typeof parsed !== 'object') return null;
        if (typeof parsed.userToken !== 'string' || parsed.userToken === '') return null;
        return {
          userToken: parsed.userToken,
          userInfo: typeof parsed.userInfo === 'string' ? parsed.userInfo : '',
          savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : 0,
        };
      } catch (error) { return null; }
    }
    let auth = readAuth();

    function saveAuth(userToken, userInfo) {
      if (typeof userToken !== 'string' || userToken === '') return;
      if (auth !== null && auth.userToken === userToken && auth.userInfo === (userInfo || '')) return;
      auth = { userToken, userInfo: userInfo || '', savedAt: Date.now() };
      try { localStorage.setItem(AUTH_STORE, JSON.stringify(auth)); } catch (error) { /* ignore */ }
    }
    function clearAuth() {
      auth = null;
      try { localStorage.removeItem(AUTH_STORE); } catch (error) { /* ignore */ }
    }
    function accountName(info) {
      if (info === null || typeof info !== 'object') return '';
      const values = [
        info.name, info.nickname, info.display_name, info.username,
        info.email, info.mobile_number, info.phone, info.mobile,
      ];
      const found = values.find(value => typeof value === 'string' && value.trim() !== '');
      if (found === undefined) return '';
      const value = found.trim();
      if (value.includes('@')) return value.replace(/^(.{1,2}).*(@.*)$/, '$1***$2');
      if (/^\d{6,}$/.test(value)) return `${value.slice(0, 3)}****${value.slice(-4)}`;
      return value.length > 18 ? `${value.slice(0, 18)}…` : value;
    }

    /* --------------------------------------------------------------- theme */

    function currentScheme() {
      try {
        const snapshot = themeService === null ? undefined : themeService.getTheme();
        const scheme = snapshot && snapshot.active ? snapshot.active.colorScheme : 'dark';
        return scheme === 'light' ? 'light' : 'dark';
      } catch (error) { return 'dark'; }
    }

    const FALLBACK = {
      light: {
        bg: '#ffffff', layer1: '#ffffff', layer2: '#f0f1f3', overlay: '#ffffff',
        menu: '#ffffff', label: '#0f1115', label2: '#667085', border: '#e4e7ec',
        border2: '#d0d5dd', brand: BLUE, idle: '#98a2b3',
      },
      dark: {
        bg: '#1b1b1c', layer1: '#242426', layer2: '#2e2e31', overlay: '#242426',
        menu: '#242426', label: '#f9fafb', label2: '#a1a1aa', border: '#3f3f46',
        border2: '#52525b', brand: BLUE, idle: '#71717a',
      },
    };
    const TOKEN_MAP = {
      bg: '--dsw-alias-bg-base',
      layer1: '--dsw-alias-bg-layer-1',
      layer2: '--dsw-alias-bg-layer-2',
      overlay: '--dsw-alias-bg-overlay',
      menu: '--dsw-menu-surface-fill',
      label: '--dsw-alias-label-primary',
      label2: '--dsw-alias-label-secondary',
      border: '--dsw-alias-border-l1',
      border2: '--dsw-alias-border-l2',
      brand: '--dsw-alias-brand-primary',
      idle: '--dsw-alias-state-idle-primary',
    };
    function readThemeVars() {
      const fallback = FALLBACK[currentScheme()];
      const probe = document.querySelector('.dsc-mark-trigger')
        || document.querySelector('[data-slot="sidebar.brand.mark"]')
        || document.querySelector('[data-slot="sidebar.brand.name"]')
        || document.body;
      let style = null;
      try { style = getComputedStyle(probe); } catch (error) { style = null; }
      const vars = {};
      for (const [key, token] of Object.entries(TOKEN_MAP)) {
        let value = '';
        try { value = style === null ? '' : style.getPropertyValue(token).trim(); } catch (error) { value = ''; }
        vars[`--dsc-${key}`] = value === '' ? fallback[key] : value;
      }
      const scheme = currentScheme();
      vars['--dsc-float-bg'] = scheme === 'light' ? '#ffffff' : '#1b1b1c';
      vars['--dsc-float-hover'] = scheme === 'light' ? '#f0f1f3' : '#2e2e31';
      return vars;
    }

    function cleanUserAgent() {
      const raw = navigator.userAgent;
      const chrome = (raw.match(/Chrome\/(\d+)/) || [])[1] || '152';
      const platform = /Windows/.test(raw)
        ? 'Windows NT 10.0; Win64; x64'
        : /Mac OS X/.test(raw)
          ? 'Macintosh; Intel Mac OS X 10_15_7'
          : 'X11; Linux x86_64';
      return `Mozilla/5.0 (${platform}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chrome}.0.0.0 Safari/537.36`;
    }

    function openExternal() {
      try { window.open(SITE, '_blank', 'noopener,noreferrer'); } catch (error) { /* ignore */ }
    }

    /* -------------------------------------------------------------- locale */

    function subscribeLocale(listener) {
      return localeService === null ? () => {} : localeService.subscribe(listener);
    }
    function localeSnapshot() {
      return localeService === null ? null : localeService.getSnapshot();
    }
    function useLocaleTick() {
      useSyncExternalStore(subscribeLocale, localeSnapshot, localeSnapshot);
    }

    /* ----------------------------------------------------------------- svg */

    function RawGlyph({ svg, width, height, className }) {
      return h('span', {
        className: className || 'dsc-glyph',
        style: { width, height, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none' },
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: svg },
      });
    }
    function MarkGlyph({ size }) {
      return h(RawGlyph, { svg: MARK_SVG, width: size, height: Math.round(size * 0.736), className: 'dsc-glyph dsc-glyph-mark' });
    }
    function Chevron() {
      return h('svg', { className: 'dsc-chevron', viewBox: '0 0 10 10', width: 10, height: 10, 'aria-hidden': 'true' },
        h('path', { d: 'M2.2 3.7 5 6.5l2.8-2.8', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }
    function CheckIcon() {
      return h('svg', { className: 'dsc-check', viewBox: '0 0 16 16', width: 15, height: 15, 'aria-hidden': 'true' },
        h('path', { d: 'M3.5 8.4 6.6 11.4 12.5 4.9', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }
    function ExternalIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('path', { d: 'M9.2 3.2h3.6v3.6M12.8 3.2 7.6 8.4', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M12.2 9.4v2.6c0 .6-.5 1.1-1.1 1.1H4.3c-.6 0-1.1-.5-1.1-1.1V5.2c0-.6.5-1.1 1.1-1.1h2.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }));
    }
    function RefreshIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('path', { d: 'M13 8a5 5 0 1 1-1.6-3.7M13 3.2v3.1H9.9', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }
    function SidebarIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('rect', { x: 2.2, y: 2.8, width: 11.6, height: 10.4, rx: 1.6, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { d: 'M6.2 2.9v10.2', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }));
    }
    /* --------------------------------------------------------------- popover */

    function usePopover() {
      const [open, setOpen] = useState(false);
      const [rect, setRect] = useState(null);
      const triggerRef = useRef(null);
      const close = useCallback(() => setOpen(false), []);
      const toggle = useCallback(rectValue => {
        if (open) { setOpen(false); return; }
        const anchor = rectValue !== undefined && rectValue !== null && typeof rectValue.left === 'number'
          ? rectValue
          : (triggerRef.current === null ? null : triggerRef.current.getBoundingClientRect());
        if (anchor === null) return;
        setRect(anchor);
        setOpen(true);
      }, [open]);
      return { open, rect, triggerRef, close, toggle };
    }

    function ProductMenu({ rect, current, onClose }) {
      useLocaleTick();
      const menuRef = useRef(null);
      const itemRefs = useRef([]);
      const currentIndex = current === 'chat' ? 1 : 0;
      const webOpen = useWebSidebarOpen();

      useEffect(() => {
        const menu = menuRef.current;
        if (typeof activeMenuClose === 'function' && activeMenuClose !== onClose) {
          try { activeMenuClose(); } catch (error) { /* ignore */ }
        }
        activeMenuClose = onClose;
        const focusTimer = setTimeout(() => {
          const item = itemRefs.current[currentIndex] || itemRefs.current[0];
          if (item) item.focus({ preventScroll: true });
        }, 20);
        const onKey = event => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
            return;
          }
          if (event.key === 'Tab') { onClose(); return; }
          const items = itemRefs.current.filter(Boolean);
          if (items.length === 0) return;
          const index = items.indexOf(document.activeElement);
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            items[(index + 1 + items.length) % items.length].focus();
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            items[(index - 1 + items.length) % items.length].focus();
          } else if (event.key === 'Home') {
            event.preventDefault();
            items[0].focus();
          } else if (event.key === 'End') {
            event.preventDefault();
            items[items.length - 1].focus();
          }
        };
        const onPointer = event => {
          if (menu !== null && menu.contains(event.target)) return;
          const target = event.target;
          if (target !== null && typeof target.closest === 'function' && target.closest('[data-dsc-trigger]') !== null) return;
          onClose();
        };
        const onResize = () => onClose();
        document.addEventListener('keydown', onKey, true);
        window.addEventListener('resize', onResize);
        const pointerTimer = setTimeout(() => document.addEventListener('pointerdown', onPointer, true), 0);
        return () => {
          clearTimeout(focusTimer);
          clearTimeout(pointerTimer);
          if (activeMenuClose === onClose) activeMenuClose = null;
          document.removeEventListener('keydown', onKey, true);
          document.removeEventListener('pointerdown', onPointer, true);
          window.removeEventListener('resize', onResize);
        };
      }, [currentIndex, onClose]);

      if (rect === null) return null;
      const openAbove = rect.bottom + 330 > window.innerHeight;
      const width = 278;
      const left = Math.min(Math.max(8, rect.left - 4), Math.max(8, window.innerWidth - width - 8));
      const position = openAbove
        ? { left, bottom: Math.max(8, window.innerHeight - rect.top + 6) }
        : { left, top: rect.bottom + 6 };
      const themeVars = readThemeVars();

      const product = (key, color, title, desc, check) => h('button', {
        type: 'button', role: 'menuitemradio', 'aria-checked': check,
        className: 'dsc-item', ref: node => { itemRefs.current[key === 'chat' ? 1 : 0] = node; },
        onClick: () => { onClose(); setMode(key); },
      },
      h('span', { className: 'dsc-item-icon', style: color === null ? undefined : { color } }, h(MarkGlyph, { size: 22 })),
      h('span', { className: 'dsc-item-text' },
        h('span', { className: 'dsc-item-title' }, title),
        h('span', { className: 'dsc-item-desc' }, desc)),
      check ? h(CheckIcon) : null);

      return ReactDOM.createPortal(
        h('div', {
          className: 'dsc-menu', role: 'menu', 'aria-label': tr('menu.label'), ref: menuRef,
          style: { ...position, width, ...themeVars },
        },
        product('harness', null, tr('harness.name'), tr('harness.desc'), current === 'harness'),
        product('chat', BLUE, tr('chat.name'), tr('chat.desc'), current === 'chat'),
        current === 'chat'
          ? h(React.Fragment, null,
            h('div', { className: 'dsc-divider' }),
            h('button', {
              type: 'button', role: 'menuitem',
              className: 'dsc-item', ref: node => { itemRefs.current[2] = node; },
              onClick: () => {
                if (guestControl.toggleWebSidebar !== null) guestControl.toggleWebSidebar();
                onClose();
              },
            },
            h('span', { className: 'dsc-item-icon dsc-item-icon-muted' }, h(SidebarIcon)),
            h('span', { className: 'dsc-item-text' },
              h('span', { className: 'dsc-item-title' }, tr('webSidebar')),
              h('span', { className: 'dsc-item-desc' }, tr(webOpen ? 'webSidebar.closeDesc' : 'webSidebar.openDesc'))),
            null),
            h('button', {
              type: 'button', role: 'menuitem', className: 'dsc-item dsc-item-compact',
              ref: node => { itemRefs.current[3] = node; },
              onClick: () => { onClose(); if (guestControl.refresh !== null) guestControl.refresh(); },
            },
            h('span', { className: 'dsc-item-icon dsc-item-icon-muted' }, h(RefreshIcon)),
            h('span', { className: 'dsc-item-text' }, h('span', { className: 'dsc-item-title' }, tr('refresh'))),
            null),
            h('button', {
              type: 'button', role: 'menuitem', className: 'dsc-item dsc-item-compact',
              ref: node => { itemRefs.current[4] = node; },
              onClick: () => { onClose(); openExternal(); },
            },
            h('span', { className: 'dsc-item-icon dsc-item-icon-muted' }, h(ExternalIcon)),
            h('span', { className: 'dsc-item-text' }, h('span', { className: 'dsc-item-title' }, tr('open.browser'))),
            null))
          : null,
        h('div', { className: 'dsc-divider' }),
        h('div', { className: 'dsc-foot' }, tr('menu.foot'))),
        document.body);
    }

    /* ------------------------------------------------------------ switchers */

    function BrandMarkSwitcher({ size }) {
      useLocaleTick();
      const popover = usePopover();
      const modeNow = useMode();
      useEffect(() => { popover.close(); }, [modeNow, popover.close]);
      const color = modeNow === 'chat' ? BLUE : 'inherit';
      return h(React.Fragment, null,
        h('span', {
          ref: popover.triggerRef,
          className: 'dsc-mark-trigger', role: 'button', tabIndex: -1,
          'data-dsc-trigger': 'true',
          'aria-haspopup': 'menu', 'aria-expanded': popover.open,
          'aria-label': tr('switch.label'), title: tr('switch.label'),
          style: { color },
          onClick: event => { event.preventDefault(); event.stopPropagation(); popover.toggle(event.currentTarget.getBoundingClientRect()); },
          onMouseDown: event => { event.stopPropagation(); },
        },
        h(MarkGlyph, { size }),
        h(Chevron)),
        popover.open
          ? h(ProductMenu, { rect: popover.rect, current: modeNow, onClose: popover.close })
          : null);
    }

    function BrandNameSwitcher() {
      useLocaleTick();
      const popover = usePopover();
      const modeNow = useMode();
      useEffect(() => { popover.close(); }, [modeNow, popover.close]);
      const isChat = modeNow === 'chat';
      const color = isChat ? BLUE : 'inherit';
      const badgeBackground = isChat ? BLUE : 'var(--dsw-alias-label-primary, #0f1115)';
      const badgeColor = isChat ? '#ffffff' : 'var(--dsw-alias-label-primary-inverted, #ffffff)';
      return h(React.Fragment, null,
        h('span', {
          ref: popover.triggerRef,
          className: 'dsc-wordmark', role: 'button', tabIndex: -1,
          'data-dsc-trigger': 'true',
          'aria-haspopup': 'menu', 'aria-expanded': popover.open,
          'aria-label': tr('switch.label'), title: tr('switch.label'),
          style: { color },
          onClick: event => { event.preventDefault(); event.stopPropagation(); popover.toggle(event.currentTarget.getBoundingClientRect()); },
          onMouseDown: event => { event.stopPropagation(); },
        },
        h('span', { className: 'dsc-wordmark-art', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: WORDMARK_SVG } }),
        h('span', { className: 'dsc-wordmark-badge', style: { background: badgeBackground, color: badgeColor } }, isChat ? 'CHAT' : 'HARNESS')),
        popover.open
          ? h(ProductMenu, { rect: popover.rect, current: modeNow, onClose: popover.close })
          : null);
    }

    function FloatingProductTrigger({ onRefresh, canRefresh }) {
      useLocaleTick();
      const popover = usePopover();
      const modeNow = useMode();
      useEffect(() => { popover.close(); }, [modeNow, popover.close]);
      const isChat = modeNow === 'chat';
      const color = isChat ? BLUE : 'inherit';
      const badgeBackground = isChat ? BLUE : 'var(--dsc-label, #0f1115)';
      return h(React.Fragment, null,
        h('div', { className: 'dsc-floating-trigger', style: { color } },
          canRefresh
            ? h('button', {
              type: 'button', className: 'dsc-floating-whale',
              title: tr('refresh'), 'aria-label': tr('refresh'),
              onClick: onRefresh,
            }, h(MarkGlyph, { size: 18 }))
            : h('span', { className: 'dsc-floating-whale dsc-floating-whale-static', 'aria-hidden': 'true' }, h(MarkGlyph, { size: 18 })),
          h('button', {
            ref: popover.triggerRef, type: 'button', className: 'dsc-floating-menu',
            'data-dsc-trigger': 'true', title: tr('switch.label'), 'aria-label': tr('switch.label'),
            'aria-haspopup': 'menu', 'aria-expanded': popover.open,
            onClick: event => popover.toggle(event.currentTarget.getBoundingClientRect()),
          },
          h('span', { className: 'dsc-floating-brand' },
            h('span', { className: 'dsc-wordmark-art', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: WORDMARK_SVG } }),
            h('span', { className: 'dsc-wordmark-badge', style: { background: badgeBackground, color: '#ffffff' } }, isChat ? 'CHAT' : 'HARNESS')),
          h(Chevron))),
        popover.open
          ? h(ProductMenu, { rect: popover.rect, current: modeNow, onClose: popover.close })
          : null);
    }

    /* --------------------------------------------------------------- guest */

    const guestControl = { refresh: null, toggleWebSidebar: null, setWebSidebar: null };

    const READ_AUTH_JS = `(() => {
      const result = { href: location.href, title: document.title, raw: null, info: null, token: '', user: null };
      try {
        result.raw = localStorage.getItem('userToken');
        result.info = localStorage.getItem('__appKit_userInfo');
      } catch (error) { /* ignore */ }
      try {
        if (result.raw !== null) {
          const parsed = JSON.parse(result.raw);
          if (parsed && typeof parsed.value === 'string') result.token = parsed.value;
        }
      } catch (error) { /* ignore */ }
      try {
        if (result.info !== null) {
          const parsed = JSON.parse(result.info);
          if (parsed && parsed.value && typeof parsed.value === 'object') result.user = parsed.value;
        }
      } catch (error) { /* ignore */ }
      return result;
    })()`;

    const READ_WEB_SIDEBAR_JS = `(() => {
      const nodes = [...document.querySelectorAll('div, aside, section')];
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.width > 180 && rect.width < 380 && rect.height > 300 && rect.left < 40) return true;
      }
      return false;
    })()`;

    const BOOTSTRAP_JS = payload => `(() => {
      const data = ${JSON.stringify(payload)};
      try {
        if (data.userToken) localStorage.setItem('userToken', data.userToken);
        if (data.userInfo) localStorage.setItem('__appKit_userInfo', data.userInfo);
        localStorage.setItem('__appKit_@deepseek/chat_themePreference', JSON.stringify({ value: data.scheme, __version: '0' }));
        localStorage.setItem('closeUnsafeEnvWarn', JSON.stringify({ value: true, __version: '0' }));
      } catch (error) { /* ignore */ }
      return true;
    })()`;

    const GUEST_CSS = '::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:rgba(128,128,128,.32);border-radius:8px;border:2px solid transparent;background-clip:padding-box}::-webkit-scrollbar-thumb:hover{background:rgba(128,128,128,.48);background-clip:padding-box}::selection{background:rgba(77,107,254,.24)}';

    function useDeepSeekGuest(enabled) {
      const hostRef = useRef(null);
      const [attempt, setAttempt] = useState(0);
      const [state, setState] = useState({
        phase: 'idle', error: '', loggedIn: false, account: '', notice: '',
      });
      const noticeTimer = useRef(0);

      useEffect(() => {
        if (state.notice === '') return undefined;
        clearTimeout(noticeTimer.current);
        noticeTimer.current = setTimeout(() => setState(current => ({ ...current, notice: '' })), 9000);
        return () => clearTimeout(noticeTimer.current);
      }, [state.notice]);

      useEffect(() => {
        if (!enabled) return undefined;
        const host = hostRef.current;
        const bridge = window.dshDesktop === undefined ? undefined : window.dshDesktop.browser;
        setState({ phase: 'boot', error: '', loggedIn: false, account: '', notice: '' });
        if (host === null) return undefined;
        if (bridge === undefined || typeof bridge.acquire !== 'function' || typeof bridge.release !== 'function') {
          setState(current => ({ ...current, phase: 'unsupported' }));
          return undefined;
        }

        let disposed = false;
        let webview = null;
        let lease = null;
        let unsubscribeOpen = null;
        let attachTimer = 0;
        let siteTimer = 0;
        let pollTimer = 0;
        let sidebarPoll = 0;
        let restoreTimer = 0;
        let restoreSettleTimer = 0;
        let noTokenTimer = 0;
        let stage = 'blank';
        let ready = false;
        let cleared = false;

        const clearTimers = () => {
          clearTimeout(attachTimer);
          clearTimeout(siteTimer);
          clearInterval(pollTimer);
          clearInterval(sidebarPoll);
          clearTimeout(restoreTimer);
          clearTimeout(restoreSettleTimer);
          clearTimeout(noTokenTimer);
          attachTimer = 0; siteTimer = 0; pollTimer = 0; sidebarPoll = 0;
          restoreTimer = 0; restoreSettleTimer = 0; noTokenTimer = 0;
        };
        const fail = (phase, message) => {
          if (disposed) return;
          clearTimers();
          setState(current => ({ ...current, phase, error: message || '' }));
        };
        const safeUrl = () => {
          try { return webview === null ? '' : String(webview.getURL()); } catch (error) { return ''; }
        };
        const isAbort = error => {
          const text = String(error === null || error === undefined ? '' : (error.message || error));
          return text.includes('ERR_ABORTED') || text.includes('-3');
        };
        const load = url => {
          if (webview === null) return;
          try {
            webview.loadURL(url).catch(error => {
              if (!disposed && !isAbort(error)) fail('error', String(error && error.message || error));
            });
          } catch (error) {
            if (!disposed) fail('error', String(error && error.message || error));
          }
        };
        const injectAuth = async () => {
          const payload = {
            userToken: auth === null ? '' : auth.userToken,
            userInfo: auth === null ? '' : auth.userInfo,
            scheme: currentScheme(),
          };
          try { await webview.executeJavaScript(BOOTSTRAP_JS(payload)); } catch (error) { /* page may already be loading */ }
        };
        const injectWebStyles = () => {
          if (webview === null) return;
          try { webview.insertCSS(GUEST_CSS); } catch (error) { /* cosmetic */ }
        };
        const applyAuth = result => {
          if (disposed || result === null || typeof result !== 'object') return;
          const token = typeof result.token === 'string' ? result.token : '';
          const href = typeof result.href === 'string' ? result.href : '';
          const onSignIn = href.includes('/sign_in');
          if (token !== '' && !onSignIn) {
            clearTimeout(noTokenTimer);
            noTokenTimer = 0;
            cleared = false;
            if (typeof result.raw === 'string') saveAuth(result.raw, typeof result.info === 'string' ? result.info : '');
            setState(current => ({ ...current, loggedIn: true, account: accountName(result.user) }));
            return;
          }
          setState(current => current.loggedIn ? { ...current, loggedIn: false, account: '' } : current);
          if (auth !== null && !cleared && onSignIn && noTokenTimer === 0) {
            noTokenTimer = setTimeout(() => {
              noTokenTimer = 0;
              if (disposed || auth === null) return;
              cleared = true;
              clearAuth();
              setState(current => ({ ...current, loggedIn: false, account: '', notice: tr('login.expired') }));
            }, 12000);
          }
        };
        const pollAuth = async () => {
          if (disposed || webview === null) return;
          try { applyAuth(await webview.executeJavaScript(READ_AUTH_JS)); } catch (error) { /* navigation in progress */ }
        };
        const pollWebSidebar = async () => {
          if (disposed || webview === null || restoringWebSidebar) return;
          try {
            const open = (await webview.executeJavaScript(READ_WEB_SIDEBAR_JS)) === true;
            if (!disposed) {
              setWebSidebarOpen(open);
              if (chatSidebarWanted !== open) {
                chatSidebarWanted = open;
                saveLayout();
              }
            }
          } catch (error) { /* navigation in progress */ }
        };
        const startPolling = () => {
          clearInterval(pollTimer);
          pollTimer = setInterval(pollAuth, 2200);
          setTimeout(pollAuth, 500);
        };
        const onDomReady = () => {
          if (disposed || webview === null) return;
          if (stage === 'blank') {
            stage = 'bootstrap';
            clearTimeout(attachTimer);
            attachTimer = 0;
            try { webview.setUserAgent(cleanUserAgent()); } catch (error) { /* keep the default UA */ }
            load(BOOTSTRAP_URL);
          } else if (stage === 'bootstrap') {
            stage = 'site';
            const injected = injectAuth();
            const guard = new Promise(resolve => setTimeout(resolve, 1500));
            void Promise.race([injected, guard]).finally(() => load(SITE));
          } else {
            injectWebStyles();
          }
        };
        const onStopLoading = () => {
          if (disposed || webview === null) return;
          const url = safeUrl();
          if (stage !== 'site' || !url.startsWith('https://chat.deepseek.com/')) return;
          injectWebStyles();
          if (ready) return;
          ready = true;
          clearTimeout(siteTimer);
          siteTimer = 0;
          setState(current => ({ ...current, phase: 'ready' }));
          try { webview.focus(); } catch (error) { /* focus is best-effort */ }
          guestControl.refresh = () => {
            try { webview.reload(); } catch (error) { /* ignore */ }
          };
          guestControl.toggleWebSidebar = () => {
            try {
              webview.executeJavaScript(`(() => {
                const isOpen = (() => {
                  for (const node of document.querySelectorAll('div, aside, section')) {
                    const rect = node.getBoundingClientRect();
                    if (rect.width > 180 && rect.width < 380 && rect.height > 300 && rect.left < 40) return true;
                  }
                  return false;
                })();
                const buttons = [...document.querySelectorAll('.ds-button, button, [role="button"]')]
                  .filter(el => {
                    const rect = el.getBoundingClientRect();
                    return rect.width > 0 && rect.height > 0 && rect.top < 80 && rect.left < 300;
                  })
                  .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
                if (buttons.length === 0) return isOpen;
                const target = isOpen ? buttons[buttons.length - 1] : buttons[0];
                target.click();
                return !isOpen;
              })()`).then(next => {
                if (disposed) return;
                clearTimeout(restoreTimer);
                clearTimeout(restoreSettleTimer);
                restoreTimer = 0;
                restoreSettleTimer = 0;
                restoringWebSidebar = false;
                const open = next === true;
                setWebSidebarOpen(open);
                if (chatSidebarWanted !== open) {
                  chatSidebarWanted = open;
                  saveLayout();
                }
              }).catch(() => {});
            } catch (error) { /* ignore */ }
          };
          guestControl.setWebSidebar = wanted => {
            const want = wanted === true;
            try {
              webview.executeJavaScript(`(() => {
                const want = ${want ? 'true' : 'false'};
                const isOpen = (() => {
                  for (const node of document.querySelectorAll('div, aside, section')) {
                    const rect = node.getBoundingClientRect();
                    if (rect.width > 180 && rect.width < 380 && rect.height > 300 && rect.left < 40) return true;
                  }
                  return false;
                })();
                if (isOpen === want) return isOpen;
                const buttons = [...document.querySelectorAll('.ds-button, button, [role="button"]')]
                  .filter(el => {
                    const rect = el.getBoundingClientRect();
                    return rect.width > 0 && rect.height > 0 && rect.top < 80 && rect.left < 300;
                  })
                  .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
                if (buttons.length === 0) return isOpen;
                const target = want ? buttons[0] : buttons[buttons.length - 1];
                target.click();
                return want;
              })()`).then(next => {
                if (!disposed) setWebSidebarOpen(next === true);
              }).catch(() => {});
            } catch (error) { /* ignore */ }
          };
          startPolling();
          void pollWebSidebar();
          sidebarPoll = setInterval(pollWebSidebar, 900);
          if (mode === 'chat' && chatSidebarWanted) {
            restoreTimer = setTimeout(() => {
              restoreTimer = 0;
              if (disposed || guestControl.setWebSidebar === null) return;
              guestControl.setWebSidebar(true);
              restoreSettleTimer = setTimeout(() => {
                restoreSettleTimer = 0;
                if (disposed) return;
                restoringWebSidebar = false;
                void pollWebSidebar();
              }, 1200);
            }, 700);
          } else {
            restoringWebSidebar = false;
          }
        };
        const onFailLoad = event => {
          if (disposed || event === undefined || event === null) return;
          if (event.isMainFrame !== true || event.errorCode === -3) return;
          if (stage === 'blank') return;
          fail('error', event.errorDescription || tr('error.load'));
        };
        const onGone = () => { if (!disposed) fail('error', tr('error.gone')); };

        (async () => {
          let reservation;
          try {
            reservation = await bridge.acquire(WORKSPACE);
          } catch (error) {
            fail('error', String(error && error.message || error));
            return;
          }
          if (disposed) {
            try { await bridge.release(reservation.lease); } catch (error) { /* ignore */ }
            return;
          }
          lease = reservation.lease;
          if (typeof bridge.onOpenRequested === 'function') {
            try {
              unsubscribeOpen = bridge.onOpenRequested(lease, url => {
                try { window.open(url, '_blank', 'noopener,noreferrer'); } catch (error) { /* ignore */ }
              });
            } catch (error) { unsubscribeOpen = null; }
          }
          const element = document.createElement('webview');
          element.className = 'dsc-webview';
          element.setAttribute('name', lease);
          element.setAttribute('partition', reservation.partition);
          element.setAttribute('src', 'about:blank#' + lease);
          element.setAttribute('allowpopups', '');
          element.setAttribute('aria-label', tr('chat.name'));
          element.addEventListener('dom-ready', onDomReady);
          element.addEventListener('did-stop-loading', onStopLoading);
          element.addEventListener('did-fail-load', onFailLoad);
          element.addEventListener('render-process-gone', onGone);
          element.addEventListener('destroyed', onGone);
          webview = element;
          host.append(element);
          attachTimer = setTimeout(() => {
            attachTimer = 0;
            if (!disposed && stage !== 'site') fail('attach', tr('error.attach'));
          }, 15000);
          siteTimer = setTimeout(() => {
            siteTimer = 0;
            if (!disposed && !ready) fail('timeout', tr('error.timeout'));
          }, 40000);
        })();

        return () => {
          disposed = true;
          clearTimers();
          if (typeof unsubscribeOpen === 'function') {
            try { unsubscribeOpen(); } catch (error) { /* ignore */ }
            unsubscribeOpen = null;
          }
          guestControl.refresh = null;
          guestControl.toggleWebSidebar = null;
          guestControl.setWebSidebar = null;
          restoringWebSidebar = false;
          setWebSidebarOpen(false);
          if (webview !== null) {
            try { webview.remove(); } catch (error) { /* ignore */ }
            webview = null;
          }
          if (lease !== null) {
            const id = lease;
            lease = null;
            try { bridge.release(id).catch(() => {}); } catch (error) { /* ignore */ }
          }
        };
      }, [enabled, attempt]);

      const reload = useCallback(() => setAttempt(value => value + 1), []);
      return {
        hostRef, phase: state.phase, error: state.error, loggedIn: state.loggedIn,
        account: state.account, notice: state.notice, reload,
        restoring: auth !== null && state.phase !== 'ready',
      };
    }

    /* -------------------------------------------------------------- surface */

    function useSidebarRect() {
      const [rect, setRect] = useState({ left: 280, top: 40, width: 280 });
      useEffect(() => {
        let frame = 0;
        const measure = () => {
          frame = 0;
          const slot = document.querySelector('[data-slot="sidebar"]');
          let column = slot === null ? null : slot.firstElementChild;
          if (column === null) {
            let node = document.querySelector('.dsc-mark-trigger');
            while (node !== null && node !== document.body) {
              const candidate = node.getBoundingClientRect();
              if (candidate.height > 300 && candidate.width > 40) { column = node; break; }
              node = node.parentElement;
            }
          }
          if (column === null) return;
          const value = column.getBoundingClientRect();
          if (value.width <= 0 || value.height <= 0) return;
          const next = {
            left: Math.round(value.right),
            top: Math.round(value.top),
            width: Math.round(value.width),
          };
          setRect(previous => previous.left === next.left && previous.top === next.top && previous.width === next.width ? previous : next);
        };
        const schedule = () => {
          if (frame === 0) frame = requestAnimationFrame(measure);
        };
        schedule();
        const slot = document.querySelector('[data-slot="sidebar"]');
        const column = slot === null ? null : slot.firstElementChild;
        let observer = null;
        if (column !== null && typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(schedule);
          observer.observe(column);
        }
        window.addEventListener('resize', schedule);
        const timer = setInterval(schedule, 900);
        return () => {
          if (frame !== 0) cancelAnimationFrame(frame);
          if (observer !== null) observer.disconnect();
          window.removeEventListener('resize', schedule);
          clearInterval(timer);
        };
      }, []);
      return rect;
    }

    function GuestVeil({ phase, error, restoring, onRetry }) {
      useLocaleTick();
      if (phase === 'unsupported' || phase === 'error' || phase === 'attach' || phase === 'timeout') {
        const title = phase === 'unsupported' ? tr('error.unsupportedTitle')
          : phase === 'attach' ? tr('error.attachTitle')
            : phase === 'timeout' ? tr('error.timeoutTitle')
              : tr('error.title');
        const body = phase === 'unsupported' ? tr('error.unsupportedBody')
          : phase === 'attach' ? tr('error.attachBody')
            : phase === 'timeout' ? tr('error.timeoutBody')
              : (error !== '' ? error : tr('error.body'));
        return h('div', { className: 'dsc-veil' },
          h('div', { className: 'dsc-veil-inner' },
            h('div', { className: 'dsc-veil-mark', style: { color: BLUE } }, h(MarkGlyph, { size: 28 })),
            h('div', { className: 'dsc-veil-title' }, title),
            h('div', { className: 'dsc-veil-body' }, body),
            h('div', { className: 'dsc-veil-actions' },
              phase === 'unsupported' ? null : h('button', { type: 'button', className: 'dsc-btn dsc-btn-primary', onClick: onRetry }, tr('retry')),
              h('button', { type: 'button', className: 'dsc-btn', onClick: openExternal }, tr('open.browser')),
              h('button', { type: 'button', className: 'dsc-btn', onClick: () => setMode('harness') }, tr('back')))));
      }
      return h('div', { className: 'dsc-veil' },
        h('div', { className: 'dsc-veil-inner' },
          h('span', { className: 'dsc-spinner', 'aria-hidden': 'true' }),
          h('div', { className: 'dsc-veil-title' }, restoring ? tr('loading.restore') : tr('loading.title')),
          h('div', { className: 'dsc-veil-body' }, restoring ? tr('loading.restoreBody') : tr('loading.body'))));
    }

    function ContentSurface() {
      useLocaleTick();
      const modeNow = useMode();
      const enabled = modeNow === 'chat';
      const guest = useDeepSeekGuest(enabled);
      const sidebar = useSidebarRect();
      const webOpen = useWebSidebarOpen();
      const themeVars = readThemeVars();

      const refreshPage = () => {
        if (guest.phase !== 'ready') return;
        try {
          if (guestControl.refresh !== null) guestControl.refresh();
        } catch (error) { /* ignore */ }
      };

      useEffect(() => {
        const root = document.documentElement;
        const hide = enabled && webOpen;
        root.classList.toggle('dsc-dsh-sidebar-hidden', hide);
        return () => { root.classList.remove('dsc-dsh-sidebar-hidden'); };
      }, [enabled, webOpen]);

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', {
          className: 'dsc-surface',
          role: enabled ? 'region' : undefined,
          'aria-label': enabled ? tr('chat.name') : undefined,
          'aria-hidden': enabled ? undefined : 'true',
          style: {
            ...themeVars,
            left: enabled && webOpen ? 0 : sidebar.left,
            top: sidebar.top,
            display: enabled ? 'flex' : 'none',
          },
        },
        h('div', { className: 'dsc-body' },
          h('div', { className: 'dsc-guest', ref: guest.hostRef }),
          enabled && guest.phase !== 'ready'
            ? h(GuestVeil, {
              phase: guest.phase, error: guest.error, restoring: guest.restoring,
              onRetry: guest.reload,
            })
            : null,
          enabled && guest.phase === 'ready' && !webOpen && sidebar.width >= 100
            ? h('button', {
              type: 'button',
              className: 'dsc-site-refresh',
              title: tr('refresh'),
              'aria-label': tr('refresh'),
              onClick: refreshPage,
            })
            : null,
          enabled && (webOpen || sidebar.width < 100)
            ? h(FloatingProductTrigger, { onRefresh: refreshPage, canRefresh: guest.phase === 'ready' })
            : null,
          enabled && guest.notice !== ''
            ? h('div', { className: 'dsc-notice', role: 'status' }, guest.notice)
            : null)));
    }

    /* ----------------------------------------------------------------- css */

    const CSS = `
html.dsc-dsh-sidebar-hidden [data-slot="sidebar"]{display:none!important}
.dsc-surface{position:fixed;right:0;bottom:0;z-index:2147482000;display:flex;flex-direction:column;pointer-events:auto;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff));border-left:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));font-family:inherit;font-size:13px;line-height:1.45}
.dsc-body{position:relative;flex:1;min-height:0;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff));overflow:hidden}
.dsc-guest{position:absolute;inset:0}
.dsc-webview{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff))}
.dsc-site-refresh{position:absolute;left:22px;top:21px;z-index:5;display:flex;align-items:center;justify-content:center;width:32px;height:24px;padding:0;border:0;background:transparent;color:#4D6BFE;cursor:pointer;border-radius:6px}
.dsc-site-refresh:hover{background:rgba(77,107,254,.08)}
.dsc-site-refresh:focus-visible{outline:2px solid rgba(77,107,254,.45);outline-offset:2px}
.dsc-veil{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff))}
.dsc-veil-inner{max-width:440px;display:flex;flex-direction:column;align-items:center;gap:10px;padding:28px;text-align:center}
.dsc-veil-mark{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:rgba(77,107,254,.1);border:1px solid rgba(77,107,254,.2);margin-bottom:2px}
.dsc-veil-title{font-size:14px;font-weight:600;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115))}
.dsc-veil-body{font-size:12px;line-height:1.6;color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085));word-break:break-word}
.dsc-veil-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:6px}
.dsc-btn{height:30px;padding:0 12px;border:1px solid var(--dsc-border2, var(--dsw-alias-border-l2, #d0d5dd));border-radius:8px;background:transparent;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));font:inherit;font-size:12px;cursor:pointer}
.dsc-btn:hover{background:var(--dsc-layer2, var(--dsw-alias-bg-layer-2, #f0f1f3))}
.dsc-btn-primary{border-color:transparent;background:#4D6BFE;color:#fff}
.dsc-btn-primary:hover{background:#4360E8}
.dsc-spinner{width:22px;height:22px;border-radius:50%;border:2px solid var(--dsc-border2, var(--dsw-alias-border-l2, #d0d5dd));border-top-color:#4D6BFE;animation:dsc-spin .8s linear infinite}
.dsc-notice{position:absolute;left:14px;bottom:14px;z-index:4;max-width:min(420px,calc(100% - 28px));padding:8px 12px;border-radius:10px;border:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));background:var(--dsc-overlay, var(--dsw-alias-bg-overlay, #ffffff));color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));box-shadow:0 8px 24px rgba(0,0,0,.18);font-size:12px}
.dsc-menu{position:fixed;z-index:2147483000;box-sizing:border-box;padding:6px;border-radius:12px;border:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));background:var(--dsc-menu, var(--dsw-menu-surface-fill, var(--dsw-alias-bg-overlay, #ffffff)));color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));box-shadow:0 18px 44px rgba(0,0,0,.26),0 2px 8px rgba(0,0,0,.12);-webkit-app-region:no-drag;animation:dsc-pop .12s ease-out}
.dsc-item{width:100%;display:flex;align-items:center;gap:10px;padding:8px 9px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.dsc-item:hover,.dsc-item:focus-visible{background:var(--dsc-layer2, var(--dsw-alias-bg-layer-2, #f0f1f3));outline:none}
.dsc-item[aria-checked="true"]{background:var(--dsc-layer2, var(--dsw-alias-bg-layer-2, #f0f1f3))}
.dsc-item-compact{padding-top:6px;padding-bottom:6px}
.dsc-item-icon{width:24px;height:24px;flex:none;display:flex;align-items:center;justify-content:center;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115))}
.dsc-item-icon-muted{color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085))}
.dsc-item-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.dsc-item-title{font-size:13px;font-weight:500;line-height:1.35;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc-item-desc{font-size:11.5px;line-height:1.35;color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc-check{color:var(--dsc-brand, var(--dsw-alias-brand-primary, #4D6BFE));flex:none}
.dsc-divider{height:1px;margin:6px 4px;background:var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec))}
.dsc-foot{padding:4px 9px 3px;font-size:10.5px;color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc-glyph svg{width:100%;height:100%;display:block}
.dsc-chevron{color:currentColor;opacity:.72;flex:none}
.dsc-mark-trigger{display:inline-flex;align-items:center;gap:1px;height:24px;padding:0 2px;margin:0 -2px;border-radius:6px;cursor:pointer;-webkit-app-region:no-drag}
.dsc-mark-trigger:hover{background:rgba(127,127,127,.14)}
.dsc-mark-trigger:active{background:rgba(127,127,127,.2)}
.dsc-wordmark{position:relative;display:inline-flex;align-items:center;width:156px;height:24px;flex:none;cursor:pointer;border-radius:4px;-webkit-app-region:no-drag}
.dsc-wordmark:hover{opacity:.85}
.dsc-wordmark-art{display:block;width:156px;height:24px;flex:none}
.dsc-wordmark-art svg{width:156px;height:24px;display:block}
.dsc-wordmark-badge{position:absolute;left:66.2%;top:22.9%;width:33.4%;height:58.4%;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;letter-spacing:.02em;line-height:1;overflow:hidden;white-space:nowrap}
.dsc-floating-trigger{position:absolute;top:4px;left:4px;z-index:3;width:190px;height:44px;display:flex;align-items:center;gap:2px;padding:0 6px;border:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));border-radius:10px;background:var(--dsc-float-bg, #ffffff);box-shadow:0 2px 8px rgba(0,0,0,.08);color:inherit;-webkit-app-region:no-drag}
.dsc-floating-whale{display:flex;align-items:center;justify-content:center;width:26px;height:34px;flex:none;padding:0;border:0;border-radius:7px;background:transparent;color:inherit;cursor:pointer}
.dsc-floating-whale:hover{background:rgba(77,107,254,.1)}
.dsc-floating-whale-static{cursor:default}
.dsc-floating-menu{display:flex;align-items:center;gap:5px;height:100%;flex:1;min-width:0;padding:0 2px;border:0;border-radius:7px;background:transparent;color:inherit;cursor:pointer}
.dsc-floating-menu:hover{background:rgba(77,107,254,.06)}
.dsc-floating-brand{position:relative;display:block;width:120px;height:18px;flex:none}
.dsc-floating-brand .dsc-wordmark-art{width:120px;height:18px}
.dsc-floating-brand .dsc-wordmark-art svg{width:120px;height:18px}
.dsc-floating-brand .dsc-wordmark-badge{left:66.2%;top:22.9%;width:33.4%;height:58.4%;font-size:7px}
@keyframes dsc-spin{to{transform:rotate(360deg)}}
@keyframes dsc-pop{from{opacity:0;transform:translateY(-3px) scale(.99)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.dsc-spinner{animation-duration:2s}.dsc-menu{animation:none}}
`;

    /* ---------------------------------------------------------------- apply */

    const DICT = {
      zh: {
        'switch.label': '切换 DeepSeek 产品',
        'menu.label': '切换产品',
        'harness.name': 'DeepSeek Harness',
        'harness.desc': '工作区、智能体与工具',
        'chat.name': 'DeepSeek 聊天',
        'chat.desc': '免费网页版对话',
        'menu.foot': '登录只保存在本机',
        'webSidebar': '网页侧栏',
        'webSidebar.openDesc': '展开后聊天侧栏替换 DSH 侧栏',
        'webSidebar.closeDesc': '收起后恢复 DSH 侧栏',
        'open.browser': '在浏览器中打开',
        'refresh': '刷新网页',
        'back': '返回 Harness',
        'loading.title': '正在打开 DeepSeek 聊天…',
        'loading.body': '首次打开需要几秒；登录后可以直接在下方输入。',
        'loading.restore': '正在恢复 DeepSeek 登录…',
        'loading.restoreBody': '正在把本机保存的登录状态交给网页版。',
        'login.expired': '登录已过期，请在页面中重新登录。',
        'error.title': '网页没有加载成功',
        'error.body': '可以重试，或改用系统浏览器打开。',
        'error.load': '网页加载失败',
        'error.attachTitle': '网页容器未能启动',
        'error.attachBody': '当前窗口拒绝了内嵌网页。请重试，或改用系统浏览器。',
        'error.timeoutTitle': '网页加载超时',
        'error.timeoutBody': '网络较慢或网页暂时不可用。可以重试。',
        'error.unsupportedTitle': '当前环境无法内嵌网页',
        'error.unsupportedBody': 'DeepSeek 聊天需要 DSH 桌面应用的内嵌网页能力。在浏览器中打开即可继续。',
        'error.gone': '网页进程意外退出。可以重试。',
        'retry': '重试',
      },
      en: {
        'switch.label': 'Switch DeepSeek product',
        'menu.label': 'Switch product',
        'harness.name': 'DeepSeek Harness',
        'harness.desc': 'Workspaces, agents and tools',
        'chat.name': 'DeepSeek chat',
        'chat.desc': 'Free web chat',
        'menu.foot': 'Sign-in is stored only on this device',
        'webSidebar': 'Web sidebar',
        'webSidebar.openDesc': 'Open it to replace the DSH sidebar',
        'webSidebar.closeDesc': 'Close it to restore the DSH sidebar',
        'open.browser': 'Open in browser',
        'refresh': 'Reload page',
        'back': 'Back to Harness',
        'loading.title': 'Opening DeepSeek chat…',
        'loading.body': 'The first open takes a few seconds; type below once it is ready.',
        'loading.restore': 'Restoring DeepSeek sign-in…',
        'loading.restoreBody': 'Handing the locally saved session to the web page.',
        'login.expired': 'The sign-in expired. Please sign in again on the page.',
        'error.title': 'The page did not load',
        'error.body': 'Retry, or open it in your system browser.',
        'error.load': 'The page failed to load',
        'error.attachTitle': 'The web container did not start',
        'error.attachBody': 'This window refused the embedded page. Retry, or open it in your browser.',
        'error.timeoutTitle': 'The page timed out',
        'error.timeoutBody': 'The network or the site is slow. You can retry.',
        'error.unsupportedTitle': 'Embedded pages are unavailable here',
        'error.unsupportedBody': 'DeepSeek chat needs the DSH desktop embedded-web capability. Open it in your browser instead.',
        'error.gone': 'The page process exited. You can retry.',
        'retry': 'Retry',
      },
    };

    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        localeService = ctx.locale;
        themeService = ctx.theme;
        tr = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, DICT), 'deepseek-chat-switch: dictionaries');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'deepseek-chat-switch.surface', order: 60,
        }, ContentSurface));
        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
          name: 'sidebar.brand.mark', priority: -1,
        }, BrandMarkSwitcher));
        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name', priority: -1,
        }, BrandNameSwitcher));
      },
    };
  },
});
