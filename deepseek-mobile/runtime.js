(() => {
  const API_KEY_STORAGE = 'chat-demo:api-key'
  const API_BASE_STORAGE = 'deepseek-demo:api-base'
  const DEMO_KEY = 'deepseek-demo'
  const DEFAULT_API_BASE = 'https://api.deepseek.com'
  const originalFetch = window.fetch.bind(window)

  const P_LOGOS = 'deepseek-demo:persona-logo'
  const P_BG = 'deepseek-demo:persona-background'
  const P_RADIUS = 'deepseek-demo:persona-radius'
  const P_BUBBLE_IMG = 'deepseek-demo:persona-bubble-image'
  const P_CSS = 'deepseek-demo:persona-css'
  const P_THEME = 'deepseek-demo:persona-theme'

  const WHALE_LOGO =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0.2 2.2 33.9 24.95" aria-hidden="true"><path fill="#4D6BFE" d="M33.7472 4.32057C33.3878 4.14492 33.2334 4.48011 33.0234 4.64989C32.9516 4.70478 32.8909 4.7765 32.8302 4.84237C32.3054 5.40296 31.6921 5.77107 30.8915 5.72716C29.7206 5.6613 28.7209 6.02941 27.8368 6.92518C27.6487 5.82084 27.0245 5.16145 26.0745 4.73845C25.5776 4.51889 25.0748 4.29861 24.7265 3.82072C24.4835 3.48041 24.4169 3.10132 24.2954 2.72735C24.2179 2.50194 24.141 2.27141 23.8812 2.23263C23.5995 2.18872 23.489 2.4251 23.3784 2.6227C22.9364 3.43065 22.7652 4.32057 22.782 5.22219C22.8208 7.25012 23.677 8.86529 25.3786 10.0143C25.5718 10.146 25.6215 10.2777 25.5608 10.4702C25.4444 10.8661 25.3068 11.2504 25.1854 11.6463C25.1078 11.8988 24.9921 11.9544 24.7214 11.8439C23.7875 11.4538 22.9811 10.8764 22.2682 10.1789C21.0585 9.00873 19.9644 7.71704 18.6003 6.70563C18.2797 6.46925 17.9592 6.2497 17.6276 6.04039C16.2357 4.68868 17.8099 3.57848 18.1743 3.44675C18.5556 3.30916 18.3068 2.83639 17.0751 2.84225C15.8434 2.84737 14.7164 3.26013 13.2798 3.80974C13.0697 3.89244 12.8487 3.95245 12.6226 4.00222C11.3192 3.75485 9.96528 3.69997 8.55136 3.85951C5.88893 4.1559 3.7622 5.41467 2.19899 7.56335C0.321085 10.146 -0.120946 13.0807 0.419884 16.1412C0.988524 19.3672 2.63516 22.0377 5.16514 24.1256C7.78878 26.2904 10.8106 27.3516 14.2582 27.1481C16.352 27.0274 18.683 26.7471 21.3125 24.5215C21.9755 24.8516 22.6715 24.9833 23.8256 25.0821C24.7148 25.1648 25.571 25.0382 26.2341 24.9006C27.2726 24.6811 27.2008 23.7195 26.8254 23.5431C23.7817 22.1255 24.4499 22.7022 23.8424 22.2353C25.3888 20.4057 27.7512 17.1534 28.4801 12.725C28.5518 12.2361 28.6433 11.5475 28.6323 11.1516C28.6265 10.9101 28.6821 10.8164 28.958 10.7886C29.7206 10.7007 30.4605 10.4922 31.1403 10.1182C33.1126 9.04094 33.9082 7.27135 34.0955 5.15047C34.1233 4.82627 34.0897 4.49109 33.7472 4.32057ZM16.5613 23.4113C13.6113 21.0921 12.1806 20.3288 11.59 20.3618C11.0374 20.3947 11.137 21.027 11.2584 21.439C11.3858 21.8459 11.5512 22.1262 11.7832 22.4834C11.9434 22.7198 12.0539 23.071 11.6229 23.3352C10.673 23.9229 9.0212 23.1376 8.94363 23.0989C7.02108 21.9667 5.41396 20.4723 4.28107 18.4282C3.18697 16.4611 2.55173 14.3504 2.44708 12.0978C2.41927 11.5541 2.57954 11.3616 3.12111 11.2628C3.83392 11.1311 4.56869 11.1033 5.28077 11.2079C8.29156 11.6477 10.8545 12.9936 13.0031 15.1262C14.2297 16.3403 15.1577 17.7915 16.1135 19.2091C17.13 20.7145 18.2234 22.1489 19.6161 23.325C20.1078 23.737 20.5001 24.0502 20.8755 24.2815C19.7434 24.4081 17.8538 24.4352 16.5613 23.4128V23.4113ZM17.9753 14.3168C17.9753 14.0753 18.1685 13.8828 18.4114 13.8828C18.4663 13.8828 18.5161 13.8938 18.5607 13.9099C18.6215 13.9318 18.6771 13.9648 18.721 14.0145C18.7986 14.0914 18.8425 14.2011 18.8425 14.3168C18.8425 14.5583 18.6493 14.7508 18.4063 14.7508C18.1633 14.7508 17.9753 14.5583 17.9753 14.3168ZM22.367 16.5694C22.0853 16.685 21.8035 16.7838 21.5327 16.7948C21.1127 16.8167 20.6545 16.6462 20.4057 16.4376C20.0193 16.1134 19.7427 15.9319 19.627 15.3662C19.5773 15.1247 19.6051 14.7508 19.649 14.5363C19.7485 14.0745 19.638 13.7781 19.3123 13.5088C19.0474 13.2893 18.71 13.2285 18.3397 13.2285C18.2014 13.2285 18.0748 13.1678 17.9804 13.1187C17.826 13.0419 17.6986 12.8494 17.8201 12.613C17.8589 12.5362 18.047 12.3496 18.0909 12.3167C18.5937 12.0305 19.1733 12.1242 19.7097 12.3386C20.2066 12.5421 20.5828 12.9153 21.1236 13.443C21.6762 14.0804 21.7757 14.256 22.0904 14.7347C22.3392 15.1086 22.5654 15.4928 22.7205 15.9327C22.8142 16.2071 22.6927 16.4318 22.367 16.5694Z"/></svg>`
    )

  const readSetting = (key) => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  }

  const writeSetting = (key, value) => {
    try {
      localStorage.setItem(key, value)
      return true
    } catch {
      // Storage may be unavailable on file:// origins.
      return false
    }
  }

  const removeSetting = (key) => {
    try {
      localStorage.removeItem(key)
    } catch {
      // Storage may be unavailable on file:// origins.
    }
  }

  const ensureSetting = (key, value) => {
    if (!readSetting(key)) {
      writeSetting(key, value)
    }
  }

  if (readSetting(API_KEY_STORAGE) === DEMO_KEY) {
    removeSetting(API_KEY_STORAGE)
  }
  removeSetting('deepseek-demo:api-mode')

  ensureSetting(API_BASE_STORAGE, DEFAULT_API_BASE)
  ensureSetting('chat-demo:locale', 'zh-CN')
  ensureSetting('chat-demo:theme-preference', 'light')
  ensureSetting('chat-demo:thinking', 'false')
  ensureSetting('chat-demo:search', 'false')

  const normalizeApiBase = (value) => {
    const raw = value.trim() || DEFAULT_API_BASE
    let parsed = null
    try {
      parsed = new URL(raw)
    } catch {
      throw new Error('API 地址格式不正确。')
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('API 地址必须以 http:// 或 https:// 开头。')
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, '')
  }

  const currentApiBase = () => {
    const saved = (readSetting(API_BASE_STORAGE) || '').trim()
    try {
      return normalizeApiBase(saved || DEFAULT_API_BASE)
    } catch {
      return DEFAULT_API_BASE
    }
  }

  const rewriteApiUrl = (url) => {
    const base = currentApiBase()
    if (!url.startsWith(DEFAULT_API_BASE) || base === DEFAULT_API_BASE) {
      return url
    }
    return `${base}${url.slice(DEFAULT_API_BASE.length)}`
  }

  window.fetch = (input, init) => {
    if (typeof input === 'string') {
      return originalFetch(rewriteApiUrl(input), init)
    }
    if (input instanceof Request) {
      const rewritten = rewriteApiUrl(input.url)
      return originalFetch(rewritten === input.url ? input : new Request(rewritten, input), init)
    }
    return originalFetch(input, init)
  }

  const maskKey = (key) => {
    if (!key) {
      return ''
    }
    if (key.length <= 8) {
      return '********'
    }
    return `${key.slice(0, 3)}${'*'.repeat(Math.min(8, key.length - 6))}${key.slice(-3)}`
  }

  const plugSvg = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 2v6" />
      <path d="M15 2v6" />
      <path d="M6 8h12v3a6 6 0 0 1-6 6v0a6 6 0 0 1-6-6V8Z" />
      <path d="M12 17v5" />
    </svg>
  `

  const paletteSvg = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 21a9 9 0 1 1 9-9c0 2.2-1.8 3-3 3h-2.2a1.8 1.8 0 0 0-1.3 3l.1.1a1.8 1.8 0 0 1-1.3 3" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  `

  const TAB_ICONS = {
    chat: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    `,
    friends: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    `,
    settings: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    `,
    whale: `
      <svg viewBox="0.2 2.2 33.9 24.95" fill="currentColor" aria-hidden="true">
        <path d="M33.7472 4.32057C33.3878 4.14492 33.2334 4.48011 33.0234 4.64989C32.9516 4.70478 32.8909 4.7765 32.8302 4.84237C32.3054 5.40296 31.6921 5.77107 30.8915 5.72716C29.7206 5.6613 28.7209 6.02941 27.8368 6.92518C27.6487 5.82084 27.0245 5.16145 26.0745 4.73845C25.5776 4.51889 25.0748 4.29861 24.7265 3.82072C24.4835 3.48041 24.4169 3.10132 24.2954 2.72735C24.2179 2.50194 24.141 2.27141 23.8812 2.23263C23.5995 2.18872 23.489 2.4251 23.3784 2.6227C22.9364 3.43065 22.7652 4.32057 22.782 5.22219C22.8208 7.25012 23.677 8.86529 25.3786 10.0143C25.5718 10.146 25.6215 10.2777 25.5608 10.4702C25.4444 10.8661 25.3068 11.2504 25.1854 11.6463C25.1078 11.8988 24.9921 11.9544 24.7214 11.8439C23.7875 11.4538 22.9811 10.8764 22.2682 10.1789C21.0585 9.00873 19.9644 7.71704 18.6003 6.70563C18.2797 6.46925 17.9592 6.2497 17.6276 6.04039C16.2357 4.68868 17.8099 3.57848 18.1743 3.44675C18.5556 3.30916 18.3068 2.83639 17.0751 2.84225C15.8434 2.84737 14.7164 3.26013 13.2798 3.80974C13.0697 3.89244 12.8487 3.95245 12.6226 4.00222C11.3192 3.75485 9.96528 3.69997 8.55136 3.85951C5.88893 4.1559 3.7622 5.41467 2.19899 7.56335C0.321085 10.146 -0.120946 13.0807 0.419884 16.1412C0.988524 19.3672 2.63516 22.0377 5.16514 24.1256C7.78878 26.2904 10.8106 27.3516 14.2582 27.1481C16.352 27.0274 18.683 26.7471 21.3125 24.5215C21.9755 24.8516 22.6715 24.9833 23.8256 25.0821C24.7148 25.1648 25.571 25.0382 26.2341 24.9006C27.2726 24.6811 27.2008 23.7195 26.8254 23.5431C23.7817 22.1255 24.4499 22.7022 23.8424 22.2353C25.3888 20.4057 27.7512 17.1534 28.4801 12.725C28.5518 12.2361 28.6433 11.5475 28.6323 11.1516C28.6265 10.9101 28.6821 10.8164 28.958 10.7886C29.7206 10.7007 30.4605 10.4922 31.1403 10.1182C33.1126 9.04094 33.9082 7.27135 34.0955 5.15047C34.1233 4.82627 34.0897 4.49109 33.7472 4.32057ZM16.5613 23.4113C13.6113 21.0921 12.1806 20.3288 11.59 20.3618C11.0374 20.3947 11.137 21.027 11.2584 21.439C11.3858 21.8459 11.5512 22.1262 11.7832 22.4834C11.9434 22.7198 12.0539 23.071 11.6229 23.3352C10.673 23.9229 9.0212 23.1376 8.94363 23.0989C7.02108 21.9667 5.41396 20.4723 4.28107 18.4282C3.18697 16.4611 2.55173 14.3504 2.44708 12.0978C2.41927 11.5541 2.57954 11.3616 3.12111 11.2628C3.83392 11.1311 4.56869 11.1033 5.28077 11.2079C8.29156 11.6477 10.8545 12.9936 13.0031 15.1262C14.2297 16.3403 15.1577 17.7915 16.1135 19.2091C17.13 20.7145 18.2234 22.1489 19.6161 23.325C20.1078 23.737 20.5001 24.0502 20.8755 24.2815C19.7434 24.4081 17.8538 24.4352 16.5613 23.4128V23.4113ZM17.9753 14.3168C17.9753 14.0753 18.1685 13.8828 18.4114 13.8828C18.4663 13.8828 18.5161 13.8938 18.5607 13.9099C18.6215 13.9318 18.6771 13.9648 18.721 14.0145C18.7986 14.0914 18.8425 14.2011 18.8425 14.3168C18.8425 14.5583 18.6493 14.7508 18.4063 14.7508C18.1633 14.7508 17.9753 14.5583 17.9753 14.3168ZM22.367 16.5694C22.0853 16.685 21.8035 16.7838 21.5327 16.7948C21.1127 16.8167 20.6545 16.6462 20.4057 16.4376C20.0193 16.1134 19.7427 15.9319 19.627 15.3662C19.5773 15.1247 19.6051 14.7508 19.649 14.5363C19.7485 14.0745 19.638 13.7781 19.3123 13.5088C19.0474 13.2893 18.71 13.2285 18.3397 13.2285C18.2014 13.2285 18.0748 13.1678 17.9804 13.1187C17.826 13.0419 17.6986 12.8494 17.8201 12.613C17.8589 12.5362 18.047 12.3496 18.0909 12.3167C18.5937 12.0305 19.1733 12.1242 19.7097 12.3386C20.2066 12.5421 20.5828 12.9153 21.1236 13.443C21.6762 14.0804 21.7757 14.256 22.0904 14.7347C22.3392 15.1086 22.5654 15.4928 22.7205 15.9327C22.8142 16.2071 22.6927 16.4318 22.367 16.5694Z" />
      </svg>
    `,
    back: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M15 18l-6-6 6-6" />
      </svg>
    `,
    close: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M6 6l12 12" />
        <path d="M18 6L6 18" />
      </svg>
    `,
    user: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    `,
    plus: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </svg>
    `,
    search: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
    `,
  }

  let shell = null
  let activeTab = 'chat'
  let chatOpen = false

  const applyShellState = () => {
    if (!shell) {
      return
    }
    const showList = activeTab === 'chat' && !chatOpen
    shell.list.hidden = !showList
    shell.chatClose.hidden = !(activeTab === 'chat' && chatOpen)
    shell.listTip.textContent = '点击 DeepSeek 开始对话'
    const index = activeTab === 'settings' ? 1 : 0
    shell.indicator.style.transform = `translateX(${index * 100}%)`
    shell.tabs.forEach((tab) => {
      const active = tab.dataset.tab === activeTab
      tab.classList.toggle('ds-tab-active', active)
      tab.setAttribute('aria-selected', String(active))
    })
  }

  const setShellTab = (tab) => {
    activeTab = tab
    if (tab !== 'settings') {
      applyShellState()
    }
  }

  const openAppSettings = () => {
    const settingsButton = document.querySelector('[class*="settings-ac14ac"]')
    if (settingsButton) {
      settingsButton.click()
      return
    }
    const openSide = [...document.querySelectorAll('button')].find(
      (button) => button.getAttribute('aria-label') === '打开边栏'
    )
    if (!openSide) {
      return
    }
    openSide.click()
    const tryOpen = (tries = 0) => {
      const button = document.querySelector('[class*="settings-ac14ac"]')
      if (button?.isConnected) {
        button.click()
        setTimeout(() => {
          document.querySelector('[class*="drawerMask-"]')?.click()
        }, 180)
        return
      }
      if (tries < 24) {
        requestAnimationFrame(() => tryOpen(tries + 1))
      }
    }
    requestAnimationFrame(() => tryOpen())
  }

  const closeSettingsIfOpen = () => {
    document.body.classList.remove('ds-settings-detail')
    const dialog = document.querySelector('.dialog-_85c1b')
    if (!dialog) {
      return
    }
    const closeButton =
      dialog.querySelector('[class*="close-"]') ||
      [...dialog.querySelectorAll('button')].find(
        (button) => button.getAttribute('aria-label') === '关闭'
      )
    closeButton?.click()
  }

  const injectShell = () => {
    if (document.querySelector('.ds-tabbar')) {
      return
    }
    const holder = document.createElement('div')
    holder.innerHTML = `
      <aside class="ds-chatlist" hidden aria-label="聊天列表">
        <div class="ds-profile">
          <span class="ds-profile-avatar">${TAB_ICONS.user}</span>
          <span class="ds-profile-name">DeepSeek 用户</span>
          <button type="button" class="ds-profile-add" aria-label="新对话">${TAB_ICONS.plus}</button>
        </div>
        <div class="ds-search">
          <span class="ds-search-icon">${TAB_ICONS.search}</span>
          <input class="ds-search-input" type="search" placeholder="搜索" aria-label="搜索聊天" />
        </div>
        <div class="ds-chatlist-list">
          <button type="button" class="ds-chatlist-item" data-contact="deepseek">
            <span class="ds-avatar">${TAB_ICONS.whale}</span>
            <span class="ds-item-body">
              <span class="ds-item-name">DeepSeek</span>
              <span class="ds-item-preview">深度求索 · 你的 AI 助手</span>
            </span>
            <span class="ds-item-time">现在</span>
          </button>
        </div>
        <div class="ds-chatlist-tip">点击 DeepSeek 开始对话</div>
      </aside>
      <button type="button" class="ds-settings-back" aria-label="返回设置列表">${TAB_ICONS.back}</button>
      <button type="button" class="ds-chat-close" hidden aria-label="关闭聊天">${TAB_ICONS.close}</button>
      <nav class="ds-tabbar" aria-label="主导航">
        <span class="ds-tabbar-indicator"></span>
        <button type="button" class="ds-tab ds-tab-active" data-tab="chat" aria-selected="true">
          <span class="ds-tab-icon">${TAB_ICONS.chat}</span>
          <span class="ds-tab-label">聊天</span>
        </button>
        <button type="button" class="ds-tab" data-tab="settings" aria-selected="false">
          <span class="ds-tab-icon">${TAB_ICONS.settings}</span>
          <span class="ds-tab-label">设置</span>
        </button>
      </nav>
    `
    document.body.appendChild(holder)
    shell = {
      list: document.querySelector('.ds-chatlist'),
      listTip: document.querySelector('.ds-chatlist-tip'),
      profileAdd: document.querySelector('.ds-profile-add'),
      settingsBack: document.querySelector('.ds-settings-back'),
      chatClose: document.querySelector('.ds-chat-close'),
      indicator: document.querySelector('.ds-tabbar-indicator'),
      tabs: [...document.querySelectorAll('.ds-tab')],
    }

    shell.list.querySelector('[data-contact="deepseek"]').addEventListener('click', () => {
      chatOpen = true
      applyShellState()
    })
    shell.profileAdd.addEventListener('click', () => {
      chatOpen = true
      activeTab = 'chat'
      applyShellState()
    })
    const searchInput = shell.list.querySelector('.ds-search-input')
    searchInput.addEventListener('input', () => {
      const keyword = searchInput.value.trim().toLowerCase()
      const item = shell.list.querySelector('[data-contact="deepseek"]')
      if (item) {
        item.style.display = keyword && !'deepseek'.includes(keyword) ? 'none' : ''
      }
    })
    shell.chatClose.addEventListener('click', () => {
      chatOpen = false
      activeTab = 'chat'
      applyShellState()
    })
    shell.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tab.classList.add('ds-tab-tap')
        setTimeout(() => tab.classList.remove('ds-tab-tap'), 450)
        const next = tab.dataset.tab
        if (next === 'settings') {
          activeTab = 'settings'
          applyShellState()
          openAppSettings()
          return
        }
        setShellTab(next)
        closeSettingsIfOpen()
      })
    })
    shell.settingsBack.addEventListener('click', () => {
      document.body.classList.remove('ds-settings-detail')
      document.body.dataset.settingsHeading = '设置'
      const title = document.querySelector('.title-_83af2')
      if (title) {
        title.dataset.settingsHeading = '设置'
        title.textContent = '设置'
      }
    })
    let hadDialog = false
    new MutationObserver(() => {
      if (!hadDialog && activeTab !== 'settings') {
        return
      }
      const open = Boolean(document.querySelector('[role="dialog"]'))
      if (hadDialog && !open) {
        document.body.classList.remove('ds-settings-detail')
        if (activeTab === 'settings') {
          activeTab = 'chat'
          applyShellState()
        }
      }
      hadDialog = open
    }).observe(document.body, { childList: true, subtree: true })
    applyShellState()
  }

  const themes = [
    {
      id: 'default',
      name: '默认',
      preview:
        'radial-gradient(900px 480px at 50% -12%, rgba(91, 157, 255, 0.1), transparent 62%), linear-gradient(160deg, #fbfcff 0%, #f4f7fc 42%, #edf3fb 100%)',
      bubble: '#EDF3FE',
      radius: 22,
      dot: false,
    },
    {
      id: 'korean-dots',
      name: '灰白韩系波点',
      preview: '#f4f5f7',
      background: 'radial-gradient(#d9dce3 1.3px, transparent 1.4px)',
      backgroundSize: '18px 18px',
      backgroundPosition: '0 0',
      backgroundRepeat: 'repeat',
      bubble: '#ffffff',
      radius: 20,
      bubbleShadow: '0 10px 26px rgba(31, 38, 49, 0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
      dot: true,
    },
  ]

  let apiUi = null
  let personaUi = null

  const getApiKey = () => readSetting(API_KEY_STORAGE) || ''

  const showStatus = (text, tone = 'muted') => {
    if (!apiUi?.status) {
      return
    }
    apiUi.status.textContent = text
    apiUi.status.dataset.tone = tone
  }

  const verifyConnection = async () => {
    const existing = getApiKey()
    const candidate = apiUi.keyInput.value.trim() || existing
    if (!candidate) {
      throw new Error('请输入 API Key。')
    }
    const endpoint = normalizeApiBase(apiUi.baseInput.value)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 12000)
    try {
      const response = await originalFetch(`${endpoint}/models`, {
        headers: { Authorization: `Bearer ${candidate}` },
        signal: controller.signal,
      })
      if (response.status === 401) {
        throw new Error('API Key 无效或已失效。')
      }
      if (response.status === 403) {
        throw new Error('当前 Key 没有访问该 API 的权限。')
      }
      if (!response.ok) {
        throw new Error(`连接失败，HTTP ${response.status}。`)
      }
    } catch (error) {
      if (error?.name === 'AbortError') {
        throw new Error('连接超时，请检查网络和 API 地址。')
      }
      if (error instanceof TypeError) {
        throw new Error('请求被浏览器拦截，请检查 CORS 或网络连接。')
      }
      throw error
    } finally {
      clearTimeout(timeout)
    }
    return { key: candidate, endpoint }
  }

  const hideLegacyApiKeyField = () => {
    const keyCell = document.querySelector('[class*="apiKey-"]')?.closest('[class*="cell-"]')
    if (keyCell) {
      keyCell.style.display = 'none'
    }
    const confirm = document.querySelector('[class*="mobileConfirm-"]')
    if (confirm) {
      confirm.style.display = 'none'
    }
  }

  const renameBrand = () => {
    document.querySelectorAll('[class*="appName-"]').forEach((element) => {
      if (element.textContent?.trim() === 'API 使用 demo') {
        element.textContent = 'DeepSeek'
      }
    })
  }

  const setTabActive = (tab, activeClass, active) => {
    if (!tab || !activeClass) {
      return
    }
    tab.classList.toggle(activeClass, active)
    tab.setAttribute('aria-selected', String(active))
  }

  const clearTabActive = (activeClass) => {
    if (!activeClass) {
      return
    }
    document.querySelectorAll(`.${activeClass}`).forEach((tab) => {
      tab.classList.remove(activeClass)
      tab.setAttribute('aria-selected', 'false')
    })
  }

  const showPersonaPane = () => {
    if (!personaUi) {
      return
    }
    personaUi.content.style.display = 'none'
    personaUi.pane.hidden = false
    personaUi.pane.scrollTop = 0
    if (apiUi) {
      apiUi.pane.hidden = true
    }
    clearTabActive(personaUi.activeClass)
    setTabActive(personaUi.navTab, personaUi.activeClass, true)
    document.body.dataset.settingsHeading = '个性化'
    const title = document.querySelector('.title-_83af2')
    if (title) {
      title.dataset.settingsHeading = '个性化'
      title.textContent = '个性化'
    }
    refreshPersonaControls()
    if (window.matchMedia('(max-width: 767px)').matches) {
      document.body.classList.add('ds-settings-detail')
    }
  }

  const showApiPane = () => {
    if (!apiUi) {
      return
    }
    apiUi.content.style.display = 'none'
    apiUi.pane.hidden = false
    apiUi.pane.scrollTop = 0
    if (personaUi) {
      personaUi.pane.hidden = true
    }
    clearTabActive(apiUi.activeClass)
    setTabActive(apiUi.navTab, apiUi.activeClass, true)
    document.body.dataset.settingsHeading = 'API 管理'
    const title = document.querySelector('.title-_83af2')
    if (title) {
      title.dataset.settingsHeading = 'API 管理'
      title.textContent = 'API 管理'
    }
    if (window.matchMedia('(max-width: 767px)').matches) {
      document.body.classList.add('ds-settings-detail')
    }
    apiUi.keyInput.value = ''
    const existing = getApiKey()
    apiUi.keyInput.placeholder = existing ? `已保存：${maskKey(existing)}` : 'sk-...'
    apiUi.baseInput.value = currentApiBase()
    if (existing) {
      showStatus(`已保存 ${maskKey(existing)}`, 'ok')
    } else {
      showStatus('请输入 API Key 后测试连接。')
    }
  }

  const hideInjectedPanes = () => {
    if (apiUi) {
      apiUi.pane.hidden = true
      apiUi.content.style.display = ''
    }
    if (personaUi) {
      personaUi.pane.hidden = true
      personaUi.content.style.display = ''
    }
    if (apiUi) {
      setTabActive(apiUi.navTab, apiUi.activeClass, false)
    }
    if (personaUi) {
      setTabActive(personaUi.navTab, personaUi.activeClass, false)
    }
  }

  const popNativeContent = () => {
    const content = apiUi?.content
    if (!content) {
      return
    }
    content.classList.remove('ds-pane-pop')
    void content.offsetWidth
    content.classList.add('ds-pane-pop')
    clearTimeout(content.dsPopTimer)
    content.dsPopTimer = setTimeout(() => {
      content.classList.remove('ds-pane-pop')
    }, 420)
  }

  const createApiPane = (className) => {
    const pane = document.createElement('div')
    pane.className = `${className} ds-api-pane`
    pane.hidden = true
    pane.setAttribute('role', 'tabpanel')
    pane.innerHTML = `
      <div class="ds-cell">
        <div class="ds-cell-text">
          <div class="ds-label">API Key</div>
          <div class="ds-description">用于调用 DeepSeek 接口，仅保存在当前浏览器。</div>
        </div>
        <input class="ds-input ds-input-key" data-role="key" type="password" autocomplete="off" spellcheck="false" placeholder="sk-..." />
      </div>
      <div class="ds-cell">
        <div class="ds-cell-text">
          <div class="ds-label">API 地址</div>
          <div class="ds-description">自定义接口域名，需允许浏览器跨域请求。</div>
        </div>
        <input class="ds-input ds-input-base" data-role="base" type="url" autocomplete="off" spellcheck="false" placeholder="${DEFAULT_API_BASE}" />
      </div>
      <div class="ds-status ds-api-status" data-role="status"></div>
      <div class="ds-cell ds-cell-actions">
        <button type="button" class="ds-btn ds-btn-secondary" data-role="test">测试连接</button>
        <button type="button" class="ds-btn ds-btn-primary" data-role="save">保存并刷新</button>
      </div>
      <div class="ds-cell ds-cell-footer">
        <a class="ds-link" href="https://platform.deepseek.com/api_keys" target="_blank" rel="noreferrer">获取 API Key</a>
        <button type="button" class="ds-link ds-link-danger" data-role="clear">清除已保存的 Key</button>
      </div>
    `
    return pane
  }

  const bindApiPane = () => {
    if (!apiUi || apiUi.bound) {
      return
    }
    apiUi.bound = true
    apiUi.testButton.addEventListener('click', async () => {
      apiUi.testButton.disabled = true
      apiUi.saveButton.disabled = true
      apiUi.testButton.textContent = '测试中…'
      try {
        const result = await verifyConnection()
        showStatus(`连接成功：${new URL(result.endpoint).host}`, 'ok')
      } catch (error) {
        showStatus(error instanceof Error ? error.message : String(error), 'error')
      } finally {
        apiUi.testButton.disabled = false
        apiUi.saveButton.disabled = false
        apiUi.testButton.textContent = '测试连接'
      }
    })
    apiUi.saveButton.addEventListener('click', async () => {
      apiUi.saveButton.disabled = true
      apiUi.testButton.disabled = true
      apiUi.saveButton.textContent = '保存中…'
      try {
        const result = await verifyConnection()
        writeSetting(API_KEY_STORAGE, result.key)
        writeSetting(API_BASE_STORAGE, result.endpoint)
        showStatus('已保存，正在刷新…', 'ok')
        setTimeout(() => location.reload(), 300)
      } catch (error) {
        showStatus(error instanceof Error ? error.message : String(error), 'error')
        apiUi.saveButton.disabled = false
        apiUi.testButton.disabled = false
        apiUi.saveButton.textContent = '保存并刷新'
      }
    })
    let clearArmed = false
    let clearTimer = null
    apiUi.clearButton.addEventListener('click', () => {
      if (!getApiKey()) {
        showStatus('当前没有已保存的 API Key。')
        return
      }
      if (!clearArmed) {
        clearArmed = true
        apiUi.clearButton.textContent = '再次点击确认清除'
        showStatus('清除后将回到未配置状态。', 'error')
        clearTimeout(clearTimer)
        clearTimer = setTimeout(() => {
          clearArmed = false
          apiUi.clearButton.textContent = '清除已保存的 Key'
          showStatus('已取消清除。')
        }, 4000)
        return
      }
      clearTimeout(clearTimer)
      removeSetting(API_KEY_STORAGE)
      showStatus('API Key 已清除，正在刷新…', 'ok')
      setTimeout(() => location.reload(), 300)
    })
  }

  const createPersonaPane = (className) => {
    const pane = document.createElement('div')
    pane.className = `${className} ds-persona-pane`
    pane.hidden = true
    pane.setAttribute('role', 'tabpanel')
    pane.innerHTML = `
      <div class="ds-cell ds-cell-stack">
        <div class="ds-cell-text">
          <div class="ds-label">主题方案</div>
          <div class="ds-description">内置浅色风格，一键切换聊天背景与气泡样式。</div>
        </div>
        <div class="ds-persona-themes" data-role="themes">
          ${themes
            .map(
              (theme) => `
            <button type="button" class="ds-persona-theme" data-theme="${theme.id}">
              <span class="ds-persona-theme-name">${theme.name}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>
      <div class="ds-cell ds-cell-stack">
        <div class="ds-cell-text">
          <div class="ds-label">鲸鱼标志</div>
          <div class="ds-description">替换侧边栏顶部的鲸鱼标志。</div>
        </div>
        <div class="ds-row-action">
          <button type="button" class="ds-btn ds-btn-secondary" data-action="logo-upload">上传图片</button>
          <button type="button" class="ds-btn ds-btn-ghost" data-action="logo-reset">恢复默认</button>
        </div>
      </div>
      <div class="ds-cell ds-cell-stack">
        <div class="ds-cell-text">
          <div class="ds-label">聊天背景</div>
          <div class="ds-description">上传图片作为对话页背景。</div>
        </div>
        <div class="ds-row-action">
          <button type="button" class="ds-btn ds-btn-secondary" data-action="bg-upload">上传图片</button>
          <button type="button" class="ds-btn ds-btn-ghost" data-action="bg-reset">清除背景</button>
        </div>
      </div>
      <div class="ds-cell ds-cell-stack">
        <div class="ds-cell-text">
          <div class="ds-label">聊天气泡</div>
          <div class="ds-description">调整圆角并上传自定义气泡材质。</div>
        </div>
        <div class="ds-row-action ds-row-action-stack">
          <div class="ds-radius-presets" data-role="radius">
            <button type="button" class="ds-radius-chip" data-radius="0">直角</button>
            <button type="button" class="ds-radius-chip" data-radius="8">小圆</button>
            <button type="button" class="ds-radius-chip" data-radius="16">圆润</button>
            <button type="button" class="ds-radius-chip" data-radius="22">默认</button>
            <button type="button" class="ds-radius-chip" data-radius="28">大圆</button>
          </div>
          <div class="ds-btn-group">
            <button type="button" class="ds-btn ds-btn-secondary" data-action="bubble-upload">上传气泡材质</button>
            <button type="button" class="ds-btn ds-btn-ghost" data-action="bubble-reset">清除材质</button>
          </div>
        </div>
      </div>
      <div class="ds-cell ds-cell-stack">
        <div class="ds-cell-text">
          <div class="ds-label">CSS 美化代码</div>
          <div class="ds-description">粘贴自定义样式，立即应用到整个界面。</div>
        </div>
        <div class="ds-row-action ds-row-action-stack">
          <textarea class="ds-textarea" data-role="css" spellcheck="false" placeholder="例如：&#10;.bubble-_4cfe7 { background: #fff; }"></textarea>
          <div class="ds-btn-group">
            <button type="button" class="ds-btn ds-btn-ghost" data-action="css-reset">清空</button>
            <button type="button" class="ds-btn ds-btn-primary" data-action="css-apply">应用 CSS</button>
          </div>
        </div>
      </div>
      <div class="ds-status ds-persona-status" data-role="status"></div>
      <input type="file" accept="image/*" data-role="logo-file" hidden />
      <input type="file" accept="image/*" data-role="bg-file" hidden />
      <input type="file" accept="image/*" data-role="bubble-file" hidden />
    `
    return pane
  }

  const readImageAsDataUrl = (file, maxDimension) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = () => reject(new Error('读取图片失败。'))
      reader.onload = () => {
        if (!maxDimension) {
          resolve(reader.result)
          return
        }
        const image = new Image()
        image.onerror = () => reject(new Error('无法解析该图片。'))
        image.onload = () => {
          let { width, height } = image
          if (maxDimension && Math.max(width, height) > maxDimension) {
            const scale = maxDimension / Math.max(width, height)
            width = Math.round(width * scale)
            height = Math.round(height * scale)
          }
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          const context = canvas.getContext('2d')
          if (!context) {
            resolve(reader.result)
            return
          }
          context.drawImage(image, 0, 0, width, height)
          try {
            resolve(canvas.toDataURL('image/png'))
          } catch {
            resolve(reader.result)
          }
        }
        image.src = reader.result
      }
      reader.readAsDataURL(file)
    })
  }

  const setPersonaStatus = (text, tone = 'muted') => {
    if (!personaUi?.status) {
      return
    }
    personaUi.status.textContent = text
    personaUi.status.dataset.tone = tone
  }

  const setPreview = (target, value) => {
    const element = personaUi?.pane?.querySelector(`[data-role="${target}"]`)
    if (!element) {
      return
    }
    if (target === 'logo-preview') {
      element.style.backgroundImage = value ? `url("${value}")` : ''
      element.classList.toggle('is-empty', !value)
    } else {
      element.style.backgroundImage = value ? `url("${value}")` : ''
      element.classList.toggle('is-empty', !value)
    }
  }

  const refreshPersonaControls = () => {
    if (!personaUi) {
      return
    }
    const radius = Number(readSetting(P_RADIUS) || 22)
    setPreview('logo-preview', readSetting(P_LOGOS) || WHALE_LOGO)
    setPreview('bg-preview', readSetting(P_BG) || '')
    setPreview('bubble-preview', readSetting(P_BUBBLE_IMG) || '')
    personaUi.css.value = readSetting(P_CSS) || ''
    const theme = readSetting(P_THEME) || 'default'
    personaUi.pane.querySelectorAll('[data-theme]').forEach((button) => {
      const active = button.dataset.theme === theme
      button.classList.toggle('is-active', active)
      button.setAttribute('aria-pressed', String(active))
    })
    personaUi.pane.querySelectorAll('[data-radius]').forEach((button) => {
      const active = Number(button.dataset.radius) === radius
      button.classList.toggle('is-active', active)
      button.setAttribute('aria-pressed', String(active))
    })
  }

  const applyTheme = (theme) => {
    writeSetting(P_THEME, theme.id)
    writeSetting(P_RADIUS, String(theme.radius))
    if (theme.background) {
      writeSetting(P_BG, '')
    }
    if (theme.bubble) {
      writeSetting(P_BUBBLE_IMG, '')
    }
    applyPersonalisation()
    refreshPersonaControls()
    setPersonaStatus(`已应用「${theme.name}」主题。`, 'ok')
  }

  const bindPersonaPane = () => {
    if (!personaUi || personaUi.bound) {
      return
    }
    personaUi.bound = true
    const pane = personaUi.pane
    pane.querySelectorAll('[data-theme]').forEach((button) => {
      button.addEventListener('click', () => {
        const theme = themes.find((item) => item.id === button.dataset.theme)
        if (theme) {
          applyTheme(theme)
        }
      })
    })

    pane.querySelectorAll('[data-radius]').forEach((button) => {
      button.addEventListener('click', () => {
        writeSetting(P_RADIUS, button.dataset.radius)
        applyPersonalisation()
        refreshPersonaControls()
        setPersonaStatus('气泡圆角已更新。', 'ok')
      })
    })

    const bindFile = (action, storageKey, maxDimension, label) => {
      const button = pane.querySelector(`[data-action="${action}"]`)
      const input = pane.querySelector(`[data-role="${action === 'logo-upload' ? 'logo-file' : action === 'bg-upload' ? 'bg-file' : 'bubble-file'}"]`)
      button.addEventListener('click', () => input.click())
      input.addEventListener('change', async () => {
        const file = input.files?.[0]
        input.value = ''
        if (!file) {
          return
        }
        try {
          const dataUrl = await readImageAsDataUrl(file, maxDimension)
          if (!writeSetting(storageKey, dataUrl)) {
            setPersonaStatus('图片太大，浏览器存储空间不足，请换一张更小的图片。', 'error')
            return
          }
          refreshPersonaControls()
          applyPersonalisation()
          setPersonaStatus(`${label}已更新。`, 'ok')
        } catch (error) {
          setPersonaStatus(error instanceof Error ? error.message : String(error), 'error')
        }
      })
    }

    bindFile('logo-upload', P_LOGOS, 0, '鲸鱼标志')
    bindFile('bg-upload', P_BG, 1600, '聊天背景')
    bindFile('bubble-upload', P_BUBBLE_IMG, 800, '气泡材质')

    pane.querySelector('[data-action="logo-reset"]').addEventListener('click', () => {
      removeSetting(P_LOGOS)
      refreshPersonaControls()
      applyPersonalisation()
      setPersonaStatus('鲸鱼标志已恢复默认。', 'ok')
    })
    pane.querySelector('[data-action="bg-reset"]').addEventListener('click', () => {
      removeSetting(P_BG)
      refreshPersonaControls()
      applyPersonalisation()
      setPersonaStatus('聊天背景已清除。', 'ok')
    })
    pane.querySelector('[data-action="bubble-reset"]').addEventListener('click', () => {
      removeSetting(P_BUBBLE_IMG)
      refreshPersonaControls()
      applyPersonalisation()
      setPersonaStatus('气泡材质已清除。', 'ok')
    })
    pane.querySelector('[data-action="css-apply"]').addEventListener('click', () => {
      writeSetting(P_CSS, personaUi.css.value)
      applyPersonalisation()
      setPersonaStatus('CSS 已应用。', 'ok')
    })
    pane.querySelector('[data-action="css-reset"]').addEventListener('click', () => {
      removeSetting(P_CSS)
      personaUi.css.value = ''
      applyPersonalisation()
      setPersonaStatus('CSS 已清空。', 'ok')
    })
  }

  const applyPersonalisation = () => {
    const theme = themes.find((item) => item.id === readSetting(P_THEME)) || themes[0]
    const customBackground = readSetting(P_BG) || ''
    const radius = Number(readSetting(P_RADIUS) || theme.radius)
    const bubbleImage = readSetting(P_BUBBLE_IMG) || ''
    const customCss = readSetting(P_CSS) || ''

    const style = document.getElementById('ds-persona-style') || document.createElement('style')
    style.id = 'ds-persona-style'
    const rules = [
      `--dsx-chat-bg: ${customBackground ? 'var(--dsw-alias-bg-base)' : (theme.background || theme.preview)};`,
      customBackground
        ? `--dsx-chat-bg-image: url("${customBackground}");`
        : `--dsx-chat-bg-image: ${theme.background || 'none'};`,
      `--dsx-chat-bg-size: ${customBackground ? 'cover' : (theme.backgroundSize || 'cover')};`,
      `--dsx-chat-bg-pos: ${theme.backgroundPosition || 'center'};`,
      `--dsx-chat-bg-repeat: ${theme.backgroundRepeat || 'no-repeat'};`,
      `--dsx-bubble-bg: ${bubbleImage ? 'var(--dsw-specific-bubble)' : (theme.bubble || '#EDF3FE')};`,
      `--dsx-bubble-image: ${bubbleImage ? `url("${bubbleImage}")` : 'none'};`,
      `--dsx-bubble-radius: ${radius}px;`,
      `--dsx-bubble-shadow: ${theme.bubbleShadow || 'none'};`,
    ]
    const nextRules = `body { ${rules.join('\n')} }`
    if (style.textContent !== nextRules) {
      style.textContent = nextRules
    }
    if (!style.isConnected) {
      document.head.appendChild(style)
    }

    const customStyle =
      document.getElementById('ds-persona-custom') || document.createElement('style')
    customStyle.id = 'ds-persona-custom'
    if (customStyle.textContent !== customCss) {
      customStyle.textContent = customCss
    }
    if (customCss) {
      document.head.appendChild(customStyle)
    } else if (customStyle.parentNode) {
      customStyle.parentNode.removeChild(customStyle)
    }

    const logoValue = readSetting(P_LOGOS) || WHALE_LOGO
    document.querySelectorAll('[class*="appName-"]').forEach((appName) => {
      const image = `url("${logoValue}")`
      if (appName.style.backgroundImage !== image) {
        appName.style.backgroundImage = image
        appName.style.backgroundSize = 'contain'
        appName.style.backgroundPosition = 'left center'
        appName.style.backgroundRepeat = 'no-repeat'
        appName.style.paddingLeft = '36px'
      }
    })
  }

  const ensureApiTab = () => {
    if (
      document.querySelector('.ds-api-nav-tab')?.isConnected &&
      document.querySelector('.ds-api-pane')?.isConnected &&
      document.querySelector('.ds-persona-nav-tab')?.isConnected &&
      document.querySelector('.ds-persona-pane')?.isConnected
    ) {
      return
    }
    const dataTab = [...document.querySelectorAll('[role="tab"]')].find(
      (tab) => tab.textContent?.trim() === '数据管理'
    )
    const navigation = dataTab?.parentElement
    const main = navigation?.parentElement
    if (!dataTab || !navigation || !main) {
      return
    }
    const content = main.querySelector('[role="tabpanel"]')
    if (!content) {
      return
    }

    const tabs = [...navigation.querySelectorAll('[role="tab"]')]
    const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || dataTab
    const activeClass = [...selected.classList].find((name) => name.startsWith('navItemActive-'))

    let navTab = navigation.querySelector('.ds-api-nav-tab')
    let pane = main.querySelector('.ds-api-pane')
    if (!navTab || !navTab.isConnected) {
      navTab = dataTab.cloneNode(true)
      navTab.classList.add('ds-api-nav-tab')
      navTab.classList.remove(...(activeClass ? [activeClass] : []))
      navTab.setAttribute('aria-selected', 'false')
      navTab.innerHTML = `${plugSvg}API 管理`
      navigation.appendChild(navTab)
    }
    if (!pane || !pane.isConnected) {
      pane = createApiPane(content.className)
      main.insertBefore(pane, content.nextSibling)
    }

    const keyInput = pane.querySelector('[data-role="key"]')
    const baseInput = pane.querySelector('[data-role="base"]')
    const status = pane.querySelector('[data-role="status"]')
    const testButton = pane.querySelector('[data-role="test"]')
    const saveButton = pane.querySelector('[data-role="save"]')
    apiUi = {
      navigation,
      main,
      content,
      navTab,
      pane,
      keyInput,
      baseInput,
      status,
      testButton,
      saveButton,
      clearButton: pane.querySelector('[data-role="clear"]'),
      tabs: [...navigation.querySelectorAll('[role="tab"]')],
      activeClass,
      bound: false,
      autoOpened: apiUi?.autoOpened ?? false,
    }
    bindApiPane()

    if (!navTab.dataset.dsApiBound) {
      navTab.dataset.dsApiBound = 'true'
      navTab.addEventListener('click', (event) => {
        event.preventDefault()
        event.stopPropagation()
        showApiPane()
      })
    }

    let personaTab = navigation.querySelector('.ds-persona-nav-tab')
    let personaPane = main.querySelector('.ds-persona-pane')
    if (!personaTab || !personaTab.isConnected) {
      personaTab = dataTab.cloneNode(true)
      personaTab.classList.add('ds-persona-nav-tab')
      personaTab.classList.remove(...(activeClass ? [activeClass] : []))
      personaTab.setAttribute('aria-selected', 'false')
      personaTab.innerHTML = `${paletteSvg}个性化`
      navigation.appendChild(personaTab)
    }
    if (!personaPane || !personaPane.isConnected) {
      personaPane = createPersonaPane(content.className)
      main.insertBefore(personaPane, content.nextSibling)
    }

    personaUi = {
      navigation,
      main,
      content,
      navTab: personaTab,
      pane: personaPane,
      css: personaPane.querySelector('[data-role="css"]'),
      status: personaPane.querySelector('[data-role="status"]'),
      activeClass,
      bound: false,
    }
    bindPersonaPane()
    refreshPersonaControls()

    if (!personaTab.dataset.dsPersonaBound) {
      personaTab.dataset.dsPersonaBound = 'true'
      personaTab.addEventListener('click', (event) => {
        event.preventDefault()
        event.stopPropagation()
        showPersonaPane()
      })
    }

    for (const tab of tabs) {
      if (tab === navTab || tab === personaTab) {
        continue
      }
      if (!tab.dataset.dsNativeHideBound) {
        tab.dataset.dsNativeHideBound = 'true'
        tab.addEventListener('click', () => {
          hideInjectedPanes()
          popNativeContent()
        })
      }
    }

    if (!navigation.dataset.dsDetailBound) {
      navigation.dataset.dsDetailBound = 'true'
      navigation.addEventListener('click', (event) => {
        if (window.matchMedia('(max-width: 767px)').matches) {
          const selectedTab = event.target.closest('[role="tab"]')
          const title = document.querySelector('.title-_83af2')
          if (selectedTab && title) {
            document.body.dataset.settingsHeading = selectedTab.textContent.trim()
            title.dataset.settingsHeading = selectedTab.textContent.trim()
            title.textContent = selectedTab.textContent.trim()
          }
          requestAnimationFrame(() => {
            document.body.classList.add('ds-settings-detail')
          })
        }
      })
    }

    hideLegacyApiKeyField()
  }

  let scheduled = false
  let rafId = 0
  let burstFrames = 0
  const runDecorate = () => {
    renameBrand()
    applyPersonalisation()
    hideLegacyApiKeyField()
    ensureApiTab()
    if (burstFrames > 0) {
      burstFrames -= 1
      rafId = requestAnimationFrame(runDecorate)
    }
  }
  const scheduleDecorate = () => {
    if (scheduled) {
      return
    }
    scheduled = true
    rafId = requestAnimationFrame(() => {
      scheduled = false
      runDecorate()
    })
  }

  const start = () => {
    injectShell()
    scheduleDecorate()
    document.addEventListener(
      'click',
      (event) => {
        const button = event.target?.closest?.('button')
        if (button && button.textContent?.trim() === '设置') {
          burstFrames = 2
          scheduleDecorate()
        }
      },
      true
    )
    new MutationObserver(scheduleDecorate).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true })
  } else {
    start()
  }

  window.__DEEPSEEK_CLONE__ = true
})()
