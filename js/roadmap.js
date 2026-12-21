// Road map page only
{
  // Highlight the room chosen on the home page (?room=...)
  const room = new URLSearchParams(location.search).get('room');
  document.querySelectorAll('.stop').forEach(s => {
    if (s.dataset.room === room) s.classList.add('selected');
  });
}
