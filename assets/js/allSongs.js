const renderSongs = mood => {
  document.querySelectorAll('#songsHere .grid-x').forEach(elem => elem.remove())
  getAllSongs().filter(song => !mood || song.mood === mood).forEach(song => {
    const songElem = document.createElement('div')
    songElem.classList = 'grid-x grid-margin-x font'
    songElem.style = 'align-items: center;'
    songElem.innerHTML = `
            <div class="cell small-1 trackImage"><img src="${artworkUrl(song)}"></div>
            <div class="cell small-3 trackName" style="margin-left:-3px;">${escapeHtml(song.title)}</div>
            <div class="cell small-2 trackArtist" style="margin-right:10px;">${escapeHtml(song.artist)}</div>
            <div class="cell small-2 trackAlbum">${escapeHtml(song.album)}</div>
            <div class="cell small-2 trackLink">${songLink(song)}</div>
            <div class="cell small-2 trackMood">${escapeHtml(song.mood)}</div>
          `
    document.getElementById('songsHere').append(songElem)
  })
}

const allSongsElem = document.createElement('tr')
allSongsElem.innerHTML = `<td>${moodDropdown(getAllSongs())}</td>`
document.getElementById('playlistHere').append(allSongsElem)
renderSongs()

document.addEventListener('click', event => {
  if (event.target.classList.contains('moodSelector')) {
    event.preventDefault()
    renderSongs(event.target.dataset.mood)
  }
})
