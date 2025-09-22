function showTab(tabId) {
  document.querySelectorAll('.content').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(tabId).classList.add('active');
}
