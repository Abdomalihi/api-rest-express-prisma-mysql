var express = require('express');
var router = express.Router();
const {
  getAllUsers, 
  getUser, 
  getUserByEmail, 
  addUser, 
  deleteUser, 
  updateUser
} = require('../models/users')

/** 
 * GET all users 
 */
router.get('/', function(req, res, next) {
  getAllUsers().then(users => res.json(users))
});

/** 
 * GET user by id
 */
router.get('/:id(\\d+)', function(req, res, next) {
  getUser(+req.params.id).then(user => res.json(user))
});

/** 
 * GET user by email
 */
router.get('/:email', function(req, res, next) {
  getUserByEmail(req.params.email).then(user => res.json(user))
});

/** 
 * Add User POST
 */
router.post('/', function(req, res, next) {
  addUser(req.body).then(user => res.json(user))
});

/** 
 * Delete User DELETE
 */
router.delete('/:id(\\d+)', function(req, res, next) {
  deleteUser(+req.params.id).then(user => res.json(user))
});

/** 
 * Update User patch
 */
router.patch('/:id(\\d+)', function(req, res, next) {
  updateUser(req.body).then(user => res.json(user))
});
 
module.exports = router;
