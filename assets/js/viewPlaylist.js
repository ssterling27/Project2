const pid = getPidFromUrl()
const playlist = getPlaylist(pid)

const renderSongs = mood => {
  document.querySelectorAll('#songsHere .grid-x').forEach(elem => elem.remove())
  getPlaylist(pid).songs.filter(song => !mood || song.mood === mood).forEach(song => {
    const songElem = document.createElement('div')
    songElem.classList = 'grid-x grid-margin-x font'
    songElem.style = 'align-items: center;'
    songElem.innerHTML = `
            <div class="cell small-1 trackImage"><img src="${artworkUrl(song)}"></div>
            <div class="cell small-2 trackName" style="margin-left:-3px;">${escapeHtml(song.title)}</div>
            <div class="cell small-2 trackArtist" style="margin-right:10px;">${escapeHtml(song.artist)}</div>
            <div class="cell small-2 trackAlbum">${escapeHtml(song.album)}</div>
            <div class="cell small-1 trackLink">${songLink(song)}</div>
            <div class="cell small-2 trackMood">${escapeHtml(song.mood)}</div>
            <div class="cell small-2 trackAdd"><button type="button" id="${song.id}" class="button deleteSong">Delete</button></div>
          `
    document.getElementById('songsHere').append(songElem)
  })
}

if (playlist) {
  const playlistNameElem = document.createElement('div')
  playlistNameElem.classList = 'enterSign has-text-centered'
  playlistNameElem.innerHTML = `
    <h1 class="loginTitle">${escapeHtml(playlist.name)}</h1><br>
    `
  document.getElementById('playlistName').prepend(playlistNameElem)

  const playlistElem = document.createElement('tr')
  playlistElem.innerHTML = `
    <td>${moodDropdown(playlist.songs)}</td>
    <td><button type="button" class="button addSongs">Add Songs</button></td>
    <td><button type="button" class="button playlistDelete">Delete Playlist</button></td>
    `
  document.getElementById('playlistHere').append(playlistElem)
  renderSongs()
} else {
  // deleted, or saved in a different browser
  window.location = 'index.html'
}

document.addEventListener('click', event => {
  if (event.target.classList.contains('moodSelector')) {
    event.preventDefault()
    renderSongs(event.target.dataset.mood)
  } else if (event.target.classList.contains('deleteSong')) {
    deleteSong(pid, event.target.id)
    event.target.closest('.grid-x').remove()
  } else if (event.target.classList.contains('addSongs')) {
    window.location = `addSongs.html?id=${pid}`
  } else if (event.target.classList.contains('playlistDelete')) {
    deletePlaylist(pid)
    window.location = 'index.html'
  }
})
