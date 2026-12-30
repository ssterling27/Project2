const playlists = loadPlaylists()

playlists.forEach(({ id, name, songs }, i) => {
  // playlists use the artwork of their first song
  const artwork = artworkUrl(songs[0])
  if (i < 5) {
    const carouselElem = document.createElement('div')
    carouselElem.classList = 'card carouselThing'
    carouselElem.innerHTML = `
      <img src="${artwork}">
      <div class="card-section cut">
        <h5 class="header">${escapeHtml(name)}</h5>
        <div class="userButton">
        <button type="button" class="button viewPlaylist" data-id="${id}">View Playlist</button>
        </div>
      </div>
      `
    document.getElementById(`carouselItem${i}Here`).append(carouselElem)
  }
  const playlistElem = document.createElement('div')
  playlistElem.classList = 'cell small-3'
  playlistElem.style = 'margin-bottom: 10px;'
  playlistElem.innerHTML = `
      <div class="card space cardStyling viewPlaylist" data-id="${id}">
      <img src="${artwork}">
      <div class="card-section cut bottom">
        <h5 class="header" style="font-size: 1.5rem;">${escapeHtml(name)}</h5>
      </div>
      </div>
      `
  document.getElementById('PlaylistHere').append(playlistElem)
})

document.addEventListener('click', event => {
  const link = event.target.closest('.viewPlaylist')
  if (link) {
    window.location = `viewPlaylist.html?id=${link.dataset.id}`
  }
})

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel')
  // nothing to show until there is a playlist
  if (!playlists.length) {
    carousel.remove()
    return
  }
  const instance = M.Carousel.init(carousel, { padding: 200 })
  setInterval(() => instance.next(1), 2000)
})
