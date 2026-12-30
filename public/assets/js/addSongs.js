let pid = window.location.href.split('/').pop()
let public = false
let thisUser = false
function removeAllChildNodes(parent) {
  while (parent.firstChild) {
    parent.removeChild(parent.firstChild);
  }
}
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

axios.get(`/api/playlists/${pid}`, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
})
  .then(({ data: playlist }) => {
    playlistUser = playlist.uid
    public = playlist.public
    const playlistNameElem = document.createElement('div')
    playlistNameElem.classList = 'enterSign has-text-centered'
    playlistNameElem.innerHTML = `
    <h1 class="loginTitle">${playlist.name}</h1><br>
    `
    playlistButtonElem = document.createElement('div')
    playlistButtonElem.classList = 'enterSign has-text-centered'
    playlistButtonElem.innerHTML = `
    <button style="margin-bottom: 0px;" type="button" class="button goToPlaylist">Go to Playlist</button>
    `
    document.getElementById('playlistName').prepend(playlistButtonElem)
    document.getElementById('playlistName').prepend(playlistNameElem)
    axios.get('/api/users/playlists', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(({ data: { id } }) => {
        if (id === playlistUser) {
          thisUser = true
        }
        if (thisUser === false && public === false) {
          window.location = '/'
        }
      })
  })
  .catch(err => console.log(err))
  // .catch(err => window.location = '/login')

document.getElementById('searchForSong').addEventListener('click', event => {
  const search = document.getElementById('songName').value
  // iTunes search is free and doesn't need an api key, but it limits how often you can search
  axios.get(`https://itunes.apple.com/search?media=music&entity=song&limit=30&term=${encodeURIComponent(search)}`)
    .then(({ data: { results: songs } }) => {
      const createResults = () => {
        const resultsElem = document.createElement('div')
        resultsElem.classList = 'card-section grid-container fluid'
        resultsElem.id = 'songsHere'
      document.getElementById('resultsHere').append(resultsElem)
      }
      if (document.getElementById('songsHere') == null) {
        createResults()
      } else {
        removeAllChildNodes(document.getElementById('songsHere'))
      }
      document.getElementById('songName').value = ''
      songs.forEach(song => {
        // itunes gives a 100px cover, ask for a bigger one
        const artwork = song.artworkUrl100 ? song.artworkUrl100.replace('100x100', '300x300') : '/assets/css/YT_Music.jpg'
        const songElem = document.createElement('div')
        songElem.classList = 'grid-x grid-margin-x font'
        songElem.style = 'align-items: center;'
        songElem.innerHTML = `
      <div class="cell small-2 trackImage"><img src="${artwork}"></div>
      <div class="cell small-2 trackName" style="margin-left:-3px;">${song.trackName}</div>
      <div class="cell small-1 trackArtist" style="margin-right:10px;">${song.artistName}</div>
      <div class="cell small-2 trackAlbum">${song.collectionName || ''}</div>
      <div class="cell small-1 trackLink"><a href="${song.trackViewUrl}">Link</a></div>
      <div class="cell small-2 trackMood"><input type="text" class="moodInput element-text" placeholder="Mood"></div>
      <div class="cell small-2 trackAdd"><button style="margin-bottom: 1rem;" type="button" class="button addSongSearch">Add Song</button></div>
      `
        
        document.getElementById('songsHere').append(songElem)
      })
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

document.addEventListener('click', event => {

  if (event.target.classList.contains('addSong')) {
    let artwork = document.getElementById('artInput').value
    document.getElementById('artInput').value = ''
    let track = document.getElementById('trackTitleInput').value
    document.getElementById('trackTitleInput').value = ''
    let artist = document.getElementById('artistNameInput').value
    document.getElementById('artistNameInput').value = ''
    let album = document.getElementById('albumNameInput').value
    document.getElementById('albumNameInput').value = ''
    let link = document.getElementById('streamLinkInput').value
    document.getElementById('streamLinkInput').value = ''
    let mood = capitalizeFirstLetter(document.getElementById('moodInput').value)
    document.getElementById('moodInput').value = ''
    let request = {
      title: track,
      artist: artist,
      album: album,
      artwork: artwork,
      mood: mood,
      link: link
    }

    axios.post(`../../api/playlists/${pid}/songs`, request, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(() => console.log('song added'))
  }
  else if (event.target.classList.contains('addSongSearch')) {
    console.log(event.target.parentNode.parentNode.childNodes)
    artwork = event.target.parentNode.parentNode.childNodes[1].lastElementChild.getAttribute('src')
    track = event.target.parentNode.parentNode.childNodes[3].innerText
    artist = event.target.parentNode.parentNode.childNodes[5].innerText
    album = event.target.parentNode.parentNode.childNodes[7].innerText
    link = event.target.parentNode.parentNode.childNodes[9].firstElementChild.href
    mood = capitalizeFirstLetter(event.target.parentNode.parentNode.childNodes[11].children[0].value)
    let request = {
      title: track,
      artist: artist,
      album: album,
      artwork: artwork,
      mood: mood,
      link: link
    }

    axios.post(`../../api/playlists/${pid}/songs`, request, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(() => event.target.parentNode.parentNode.remove())
  }
  else if (event.target.classList.contains('goToPlaylist')) {
    window.location = `/playlists/${pid}`
  }
})

document.getElementById('logOut').addEventListener('click', () => {
  localStorage.removeItem('token')
  window.location = '/login'
})