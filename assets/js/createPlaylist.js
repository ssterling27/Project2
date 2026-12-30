document.getElementById('createPlaylist').addEventListener('click', () => {
  const name = document.getElementById('playlistName').value.trim()
  if (!name) { return }
  const { id } = createPlaylist(name)
  window.location = `addSongs.html?id=${id}`
})

// pressing enter creates the playlist instead of reloading the page
document.getElementById('playlistName').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault()
    document.getElementById('createPlaylist').click()
  }
})
