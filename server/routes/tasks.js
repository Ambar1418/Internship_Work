import express from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';

const router = express.Router();

// Helper to validate Mongoose ObjectIds
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * @route   GET /tasks
 * @desc    Fetch all tasks, sorted by creation date (newest first)
 */
router.get('/', async (req, res) => {
  console.log('GET /tasks - Fetching all tasks...');
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    console.log(`GET /tasks - Successfully fetched ${tasks.length} tasks.`);
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      message: 'Failed to retrieve tasks due to database error',
      error: error.message,
    });
  }
});

/**
 * @route   POST /tasks
 * @desc    Create a new task (Validates presence of taskName)
 */
router.post('/', async (req, res) => {
  console.log('POST /tasks - Received task creation request:', req.body);
  try {
    const { taskName, description } = req.body;

    // Strict validation
    if (!taskName || typeof taskName !== 'string' || !taskName.trim()) {
      console.warn('POST /tasks - Validation failed: Missing or empty taskName');
      return res.status(400).json({
        message: 'Validation Error: Task Name is required and cannot be empty.',
      });
    }

    const newTask = new Task({
      taskName: taskName.trim(),
      description: description ? description.trim() : '',
      completed: false, // Starts as incomplete
    });

    const savedTask = await newTask.save();
    console.log('POST /tasks - Successfully saved task:', savedTask._id);
    res.status(201).json(savedTask);
  } catch (error) {
    console.error('Error saving task:', error);
    res.status(500).json({
      message: 'Failed to create task due to database error',
      error: error.message,
    });
  }
});

/**
 * @route   PUT /tasks/:id
 * @desc    Update task completion status or modify task contents
 */
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  console.log(`PUT /tasks/${id} - Received update request:`, req.body);

  if (!isValidObjectId(id)) {
    console.warn(`PUT /tasks/${id} - Invalid Mongoose ID`);
    return res.status(400).json({
      message: 'Validation Error: The provided Task ID format is invalid.',
    });
  }

  try {
    const { completed, taskName, description } = req.body;
    
    // Find task first
    const task = await Task.findById(id);
    if (!task) {
      console.warn(`PUT /tasks/${id} - Task not found`);
      return res.status(404).json({ message: 'Task not found' });
    }

    // Apply updates if they are provided
    if (completed !== undefined) {
      task.completed = !!completed;
    }
    if (taskName !== undefined) {
      if (typeof taskName !== 'string' || !taskName.trim()) {
        return res.status(400).json({
          message: 'Validation Error: Task Name cannot be updated to an empty value.',
        });
      }
      task.taskName = taskName.trim();
    }
    if (description !== undefined) {
      task.description = description ? description.trim() : '';
    }

    const updatedTask = await task.save();
    console.log(`PUT /tasks/${id} - Successfully updated task. Completed: ${updatedTask.completed}`);
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error(`Error updating task ${id}:`, error);
    res.status(500).json({
      message: 'Failed to update task due to database error',
      error: error.message,
    });
  }
});

/**
 * @route   DELETE /tasks/:id
 * @desc    Remove a task permanently
 */
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  console.log(`DELETE /tasks/${id} - Received deletion request`);

  if (!isValidObjectId(id)) {
    console.warn(`DELETE /tasks/${id} - Invalid Mongoose ID`);
    return res.status(400).json({
      message: 'Validation Error: The provided Task ID format is invalid.',
    });
  }

  try {
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      console.warn(`DELETE /tasks/${id} - Task not found`);
      return res.status(404).json({ message: 'Task not found' });
    }

    console.log(`DELETE /tasks/${id} - Successfully deleted task from database.`);
    res.status(200).json({
      message: 'Task deleted successfully',
      id: id,
    });
  } catch (error) {
    console.error(`Error deleting task ${id}:`, error);
    res.status(500).json({
      message: 'Failed to delete task due to database error',
      error: error.message,
    });
  }
});

export default router;
