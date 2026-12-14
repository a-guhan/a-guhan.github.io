const browser = ['document', 'window', 'matchMedia', 'localStorage', 'devicePixelRatio', 'performance', 'requestAnimationFrame', 'addEventListener', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'ResizeObserver', 'AudioContext', 'AudioParam', 'Event', 'EventTarget', 'confirm'];

export default [{
  languageOptions: { globals: Object.fromEntries([...browser, 'process', 'URL'].map(name => [name, 'readonly'])) },
  rules: { 'no-undef': 'error', 'no-unused-vars': 'error', 'no-const-assign': 'error', 'no-import-assign': 'error', 'no-dupe-keys': 'error', 'no-redeclare': 'error' },
}];
