// all playlists live in this browser's localStorage, there is no server or login
const STORAGE_KEY = 'moodify'
const DEFAULT_ARTWORK = 'assets/css/YT_Music.jpg'

const loadPlaylists = () => (JSON.parse(localStorage.getItem(STORAGE_KEY)) || { playlists: [] }).playlists

const savePlaylists = playlists => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ playlists }))
  } catch (err) {
    alert('Could not save, your browser storage is full or turned off')
    throw err
  }
}

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

const getPlaylist = pid => loadPlaylists().find(({ id }) => id === pid)

const getAllSongs = () => loadPlaylists().flatMap(({ songs }) => songs)

const createPlaylist = name => {
  const playlist = { id: newId(), name, songs: [] }
  savePlaylists([...loadPlaylists(), playlist])
  return playlist
}

const deletePlaylist = pid => savePlaylists(loadPlaylists().filter(({ id }) => id !== pid))

const addSong = (pid, song) => {
  const playlists = loadPlaylists()
  playlists.find(({ id }) => id === pid).songs.push({ id: newId(), ...song })
  savePlaylists(playlists)
}

const deleteSong = (pid, sid) => {
  const playlists = loadPlaylists()
  const playlist = playlists.find(({ id }) => id === pid)
  playlist.songs = playlist.songs.filter(({ id }) => id !== sid)
  savePlaylists(playlists)
}

// the playlist id from links like viewPlaylist.html?id=abc
const getPidFromUrl = () => new URLSearchParams(window.location.search).get('id')

// use on anything typed in or from itunes before it goes in innerHTML, so it can't run as code
const escapeHtml = text => String(text ?? '').replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`)

// only allow normal web links, not things like javascript:
const safeUrl = url => /^https?:\/\//i.test(url) ? escapeHtml(url) : ''

const artworkUrl = song => safeUrl(song?.artwork) || DEFAULT_ARTWORK

const songLink = song => safeUrl(song.link) ? `<a href="${safeUrl(song.link)}" target="_blank" rel="noopener noreferrer">Link</a>` : ''

const capitalizeFirstLetter = string => string.charAt(0).toUpperCase() + string.slice(1)

const uniqueMoods = songs => [...new Set(songs.map(({ mood }) => mood).filter(mood => mood))]

const moodDropdown = songs => `
    <div class="dropdown">
    <button class="button dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">Sort by Mood</button>
    <ul class="dropdown-menu" id="moodsHere" aria-labelledby="dropdownMenuButton1">
    <li><a class="dropdown-item moodSelector" href="">All</a></li>
    ${uniqueMoods(songs).map(mood => `<li><a class="dropdown-item moodSelector" href="" data-mood="${escapeHtml(mood)}">${escapeHtml(mood)}</a></li>`).join('')}
    </ul>
    </div>`
