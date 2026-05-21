const router = require('express').Router();
const c = require('../controllers/interactionController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/customer/:customerId', c.listByCustomer);
router.post('/', c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
