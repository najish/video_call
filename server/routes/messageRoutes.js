const router = require('express').Router()
const {loadHistory, saveMessage} = require('../controllers/messageController')

router.get('/loadHistory',loadHistory)
router.post('/saveMessage',saveMessage)


module.exports = router