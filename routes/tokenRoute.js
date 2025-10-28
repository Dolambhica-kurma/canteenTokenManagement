const express = require('express');
const {
    getTokens,
    createToken,
    updateToken,
    deleteToken,
} = require('../controllers/tokenController');

const router = express.Router();

router.route('/').get(getTokens).post(createToken);
router.route('/:id').put(updateToken).delete(deleteToken);

module.exports = router;