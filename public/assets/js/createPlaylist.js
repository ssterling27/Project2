axios.get(`../api/users/playlists`, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
})
.then(data => {
  return data
})
.catch(err => window.location = '/login')

document.getElementById('createPlaylist').addEventListener('click', event => {
  event.preventDefault()
  axios.post('../api/playlists', {
    name: document.getElementById('playlistName').value
  }, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  })
  .then(({ data: { id }}) => {
    window.location = `/playlists/add/${id}`
  })
  .catch(err => console.log(err))
})

// pressing enter creates the playlist instead of reloading the page
document.getElementById('playlistName').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault()
    document.getElementById('createPlaylist').click()
  }
})

document.getElementById('logOut').addEventListener('click', () => {
  localStorage.removeItem('token')
  window.location = '/login'
})