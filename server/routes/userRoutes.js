const router = require('express').Router();
const { getUsers, getUser, createUser, updateUser, deleteUser, findFriend } = require('../controllers/userController');

router.route('/')
  .get(getUsers)
  .post(createUser);

router.route('/find-friend')
  .get(findFriend);  

router.route('/:id')
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser);

module.exports = router;
