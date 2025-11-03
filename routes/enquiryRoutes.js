const router = require('express').Router();
const ctrl = require('../controllers/enquiryController');
const auth = require('../middlewares/auth');


// Public submission (no auth)
router.post('/public', ctrl.submitPublic);


// Protected listing
router.get('/public', auth, ctrl.getPublic);
router.get('/private', auth, ctrl.getPrivate);
router.patch('/:id/claim', auth, ctrl.claim);


module.exports = router;