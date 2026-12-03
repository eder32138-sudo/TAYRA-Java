const express = require('express');
const router = express.Router();

const recepcionController = require('../controllers/recepcionController');

router.get('/', recepcionController.listar);
router.post('/', recepcionController.registrar);

module.exports = router;
