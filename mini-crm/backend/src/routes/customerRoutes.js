const router = require('express').Router();
const c = require('../controllers/customerController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);

// Trash
router.get('/trash', authorize('admin'), c.trash);

// CRUD
router.get('/', c.list);
router.get('/:id', c.detail);
router.post('/', upload.single('avatar'), c.create);
router.put('/:id', upload.single('avatar'), c.update);
router.delete('/:id', c.softDelete);
router.patch('/:id/restore', authorize('admin'), c.restore);
router.delete('/:id/permanent', authorize('admin'), c.hardDelete);

module.exports = router;
