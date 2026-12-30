const pid = getPidFromUrl()
const playlist = getPlaylist(pid)
// songs from the last search, in the order they are shown
let results = []

if (playlist) {
  const playlistNameElem = document.createElement('div')
  playlistNameElem.classList = 'enterSign has-text-centered'
  playlistNameElem.innerHTML = `
    <h1 class="loginTitle">${escapeHtml(playlist.name)}</h1><br>
    `
  const playlistButtonElem = document.createElement('div')
  playlistButtonElem.classList = 'enterSign has-text-centered'
  playlistButtonElem.innerHTML = `
    <button style="margin-bottom: 0px;" type="button" class="button goToPlaylist">Go to Playlist</button>
    `
  document.getElementById('playlistName').prepend(playlistNameElem, playlistButtonElem)
} else {
  // deleted, or saved in a different browser
  window.location = 'index.html'
}

const renderResults = () => {
  document.getElementById('songsHere')?.remove()
  const resultsElem = document.createElement('div')
  resultsElem.classList = 'card-section grid-container fluid'
  resultsElem.id = 'songsHere'
  if (!results.length) { resultsElem.textContent = 'No songs found' }
  results.forEach((song, i) => {
    const songElem = document.createElement('div')
    songElem.classList = 'grid-x grid-margin-x font'
    songElem.style = 'align-items: center;'
    songElem.innerHTML = `
      <div class="cell small-2 trackImage"><img src="${artworkUrl(song)}"></div>
      <div class="cell small-2 trackName" style="margin-left:-3px;">${escapeHtml(song.title)}</div>
      <div class="cell small-1 trackArtist" style="margin-right:10px;">${escapeHtml(song.artist)}</div>
      <div class="cell small-2 trackAlbum">${escapeHtml(song.album)}</div>
      <div class="cell small-1 trackLink">${songLink(song)}</div>
      <div class="cell small-2 trackMood"><input type="text" class="moodInput element-text" placeholder="Mood"></div>
      <div class="cell small-2 trackAdd"><button style="margin-bottom: 1rem;" type="button" class="button addSongSearch" data-index="${i}">Add Song</button></div>
      `
    resultsElem.append(songElem)
  })
  document.getElementById('resultsHere').append(resultsElem)
}

document.getElementById('searchForSong').addEventListener('click', () => {
  const search = document.getElementById('songName').value.trim()
  if (!search) { return }
  // iTunes search is free and doesn't need an api key, but it limits how often you can search
  fetch(`https://itunes.apple.com/search?media=music&entity=song&limit=30&term=${encodeURIComponent(search)}`)
    .then(res => {
      if (!res.ok) { throw new Error(`iTunes search failed with status ${res.status}`) }
      return res.json()
    })
    .then(({ results: songs }) => {
      results = songs.map(song => ({
        title: song.trackName,
        artist: song.artistName,
        album: song.collectionName || '',
        // itunes gives a 100px cover, ask for a bigger one
        artwork: (song.artworkUrl100 || '').replace('100x100', '300x300'),
        link: song.trackViewUrl || ''
      }))
      document.getElementById('songName').value = ''
      renderResults()
    })
    .catch(err => {
      console.error(err)
      alert('Song search is unavailable right now, try again in a minute')
    })
})

// pressing enter searches instead of reloading the page
document.getElementById('songName').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault()
    document.getElementById('searchForSong').click()
  }
})

// read an input and clear it
const takeValue = id => {
  const input = document.getElementById(id)
  const value = input.value.trim()
  input.value = ''
  return value
}

document.addEventListener('click', event => {
  if (event.target.classList.contains('addSong')) {
    if (!document.getElementById('trackTitleInput').value.trim()) {
      alert('Give the song a title first')
      return
    }
    addSong(pid, {
      title: takeValue('trackTitleInput'),
      artist: takeValue('artistNameInput'),
      album: takeValue('albumNameInput'),
      artwork: takeValue('artInput'),
      mood: capitalizeFirstLetter(takeValue('moodInput')),
      link: takeValue('streamLinkInput')
    })
  } else if (event.target.classList.contains('addSongSearch')) {
    const songElem = event.target.closest('.grid-x')
    const mood = capitalizeFirstLetter(songElem.querySelector('.moodInput').value.trim())
    addSong(pid, { ...results[event.target.dataset.index], mood })
    songElem.remove()
  } else if (event.target.classList.contains('goToPlaylist')) {
    window.location = `viewPlaylist.html?id=${pid}`
  }
})
