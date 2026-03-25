const express = require('express');

const { UserController } = require('../../controllers');
const {AuthRequestMiddleware } = require('../../middlewares');

const router = express.Router();

router.post('/signup', AuthRequestMiddleware.validateCreateRequest, UserController.signup);
router.post('/signin', AuthRequestMiddleware.validateCreateRequest, UserController.signin);
router.post('/role', AuthRequestMiddleware.checkAuth, AuthRequestMiddleware.isAdmin, UserController.addroleToUser)

module.exports = router;