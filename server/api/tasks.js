const express = require('express');
const router = express.Router();
const { createTask, getTasks, updateTask, deleteTask } = require('../handlers/tasks');
const { protect } = require('../guards/jwt');
const uploader = require('../guards/uploader');

// All task routes are protected
router.use(protect);

router.post('/', uploader.single('attachment'), createTask);
router.get('/', getTasks);
router.put('/:id', uploader.single('attachment'), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
