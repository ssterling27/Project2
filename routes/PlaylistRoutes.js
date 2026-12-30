const router = require('express').Router()
const { Post, User, Playlist } = require('../models')
const passport = require('passport')

router.get('/playlists', passport.authenticate('jwt'), (req, res) => {
  Playlist.findAll({ include: ['u'] } )
  .then(playlists => res.json(playlists))
  .catch(err => { console.log(err); res.sendStatus(500) })
})

router.get('/playlists/public', passport.authenticate('jwt'), (req, res) => {
  Playlist.findAll({ where: { public: true}, include: ['u'] } )
  .then(playlists => res.json(playlists))
  .catch(err => { console.log(err); res.sendStatus(500) })
})

router.get('/playlists/user/:uid', passport.authenticate('jwt'), (req, res) => {
  Playlist.findAll({ where: { uid: req.params.uid }, include: ['u'] })
    .then(playlists => res.json(playlists))
    .catch(err => { console.log(err); res.sendStatus(500) })
})

router.get('/playlists/:pid', passport.authenticate('jwt'), (req, res) => {
  Playlist.findOne({ where: {id: req.params.pid }, include: ['u']})
    .then(playlist => res.json(playlist))
    .catch(err => { console.log(err); res.sendStatus(500) })
})

router.post('/playlists', passport.authenticate('jwt'), (req, res) => Playlist.create({
  name: req.body.name,
  uid: req.user.id,
  public: false
})
  .then(playlist => Playlist.findOne({ where: { id: playlist.id }, include: 'u'}))
  .then(playlist => res.json(playlist))
  .catch(err => { console.log(err); res.sendStatus(500) })
)

router.put('/playlists/:pid', (req, res) =>
  Playlist.update(req.body, { where: { id: req.params.pid } })
  .then(() => res.sendStatus(200))
  .catch(err => { console.log(err); res.sendStatus(500) })
)

router.delete('/playlists/:pid', (req, res) => Playlist.destroy({ where: {id: req.params.pid } })
  .then(() => res.sendStatus(200))
  .catch(err => { console.log(err); res.sendStatus(500) }))

module.exports = router