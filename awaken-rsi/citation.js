const button = document.querySelector('.citation-copy');
const code = document.querySelector('#citation-code');
let resetTimer;
button?.addEventListener('click', async () => {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(code.textContent.trim() + '\n');
    button.textContent = '已复制';
  } catch {
    button.textContent = '复制失败';
  }
  resetTimer = setTimeout(() => { button.textContent = '复制'; }, 2000);
});
