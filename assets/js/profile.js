const playlists = loadPlaylists()
const firstSong = getAllSongs()[0]

if (firstSong) {
  const allSongsElem = document.createElement('div')
  allSongsElem.classList = 'cell small-3'
  allSongsElem.id = 'allSongs'
  allSongsElem.innerHTML = `
      <div class="card space cardStyling allSongsLink">
      <img src="${artworkUrl(firstSong)}">
      <div class="card-section">
        <h5>All Songs</h5>
      </div>
      </div>
      `
  document.getElementById('playlistsHere').append(allSongsElem)
}

playlists.forEach(({ id, name, songs }) => {
  const playlistElem = document.createElement('div')
  playlistElem.classList = 'cell small-3'
  playlistElem.innerHTML = `
      <div class="card space cardStyling playlistLink" data-id="${id}">
      <img src="${artworkUrl(songs[0])}">
      <div class="card-section">
        <h5>${escapeHtml(name)}</h5>
        <button type="button" class="button playlistDelete">Delete Playlist</button>
      </div>
      </div>
      `
  document.getElementById('playlistsHere').append(playlistElem)
})

document.addEventListener('click', event => {
  const card = event.target.closest('.playlistLink')
  if (event.target.classList.contains('playlistDelete')) {
    deletePlaylist(card.dataset.id)
    // reload so All Songs stays up to date
    window.location.reload()
  } else if (card) {
    window.location = `viewPlaylist.html?id=${card.dataset.id}`
  } else if (event.target.closest('.allSongsLink')) {
    window.location = 'allSongs.html'
  }
})
