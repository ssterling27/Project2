const router = require('express').Router()
const { Post, User, Playlist, Song } = require('../models')
const passport = require('passport')
// get request for the songs in a playlist
router.get('/playlists/:pid/songs', (req, res) => {
  Song.findAll({ where: { pid: req.params.pid }})
    .then(songs => res.json(songs))
    .catch(err => { console.log(err); res.sendStatus(500) })
})
// get request for all songs belonging to a user
router.get('/allsongs/:uid', passport.authenticate('jwt'), (req, res) => {
  Playlist.findAll({ where: { uid: req.params.uid }, include: ['u'] } )
  .then(playlists => {
    const playlist_ids = playlists.map(playlist => playlist.id)
      return Song.findAll({ where: { pid: playlist_ids } })
        .then(songs => {
          res.json(songs)
        })
  }).catch(err => { console.log(err); res.sendStatus(500) })
  })

router.get('/playlists/:pid/song', (req, res) => {
  Song.findOne({ where: { pid: req.params.pid }})
  .then(song => res.json(song))
  .catch(err => { console.log(err); res.sendStatus(500) })
})

router.get('/allsong/:uid', passport.authenticate('jwt'), (req, res) => {
  Playlist.findOne({ where: { uid: req.params.uid }, include: ['u'] })
  // .then(playlist => res.json(playlist))
    .then(playlist => {
      // new users have no playlists yet
      if (!playlist) { return res.json(null) }
      Song.findOne({ where: { pid: playlist.id } } )
        .then(song => res.json(song))
        .catch(err => { console.log(err); res.sendStatus(500) })
        })
    .catch(err => { console.log(err); res.sendStatus(500) })
    })



router.get('/allsongs/:uid/mood/:mid', passport.authenticate('jwt'), (req, res) => {
  Playlist.findAll({ where: { uid: req.params.uid }, include: ['u'] })
    .then(playlists => {
      const playlist_ids = playlists.map(playlist => playlist.id)
      return Song.findAll({
        where: {
          pid: playlist_ids,
          mood: req.params.mid
      }
    })
        .then(songs => {
          res.json(songs)
        })
    }).catch(err => { console.log(err); res.sendStatus(500) })
})

// get request for specific mood
router.get('/playlists/:pid/songs/mood/:mid', passport.authenticate('jwt'), (req, res) => {
  Song.findAll({ where: [ { pid: req.params.pid }, { mood: req.params.mid } ] })
    .then(songs => res.json(songs))
    .catch(err => { console.log(err); res.sendStatus(500) })
})
// post request to add new song
router.post('/playlists/:pid/songs', passport.authenticate('jwt'), (req, res) => Song.create({
  title: req.body.title,
  artist: req.body.artist,
  album: req.body.album,
  mood: req.body.mood,
  link: req.body.link,
  pid: req.params.pid,
  artwork: req.body.artwork
})
  .then(song => Song.findOne({ where: { id: song.id } }))
  .then(song => res.json(song))
  .catch(err => { console.log(err); res.sendStatus(500) })
)

router.put('/playlists/:pid/songs/:sid', passport.authenticate('jwt'), (req, res) => Song.update({
  title: req.body.title,
  artist: req.body.artist,
  album: req.body.album,
  mood: req.body.mood,
  link: req.body.link,
  pid: req.params.pid,
  artwork: req.body.artwork
}, {where: { id: req.params.sid }} )
  .then(() => res.sendStatus(200))
  .catch(err => { console.log(err); res.sendStatus(500) })
)

router.delete('/playlists/:pid/songs/:sid', (req, res) => Song.destroy({ where: { id: req.params.sid } })
  .then(() => res.sendStatus(200))
  .catch(err => { console.log(err); res.sendStatus(500) })
)

module.exports = router