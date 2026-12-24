document.getElementById('copy-guide').addEventListener('click', async () => {
  const status = document.getElementById('share-status');
  const url = 'https://itzhaolei.github.io/pacepier-site/guide.html';
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Guide link copied. Ready to share.';
    } else {
      status.textContent = url;
    }
  } catch {
    status.textContent = 'Copy this link: ' + url;
  }
});
