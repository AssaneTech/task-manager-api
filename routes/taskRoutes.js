const router = require('express').Router();
const verifyToken = require('../middlewares/verifyToken');
const taskController = require('../controllers/taskController');

router.use(verifyToken);

router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
