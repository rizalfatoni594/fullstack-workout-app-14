import mongoose from 'mongoose';
import { Workout } from '../models/workoutModel.js';

// Get all workouts
async function getWorkouts(req, res) {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 });

    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get a single workout
async function getWorkout(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid workout id.' });
    }

    const workout = await Workout.findById(id);

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }

    res.status(200).json(workout);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Create a workout
async function createWorkout(req, res) {
  try {
    const { title, load, reps } = req.body;

    const workout = await Workout.create({ title, load, reps });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update a workout
async function updateWorkout(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid workout id.' });
    }

    const workout = await Workout.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true },
    );

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }

    res.status(200).json(workout);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a workout
async function deleteWorkout(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid workout id.' });
    }

    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }

    res.status(200).json(workout);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export { getWorkouts, getWorkout, createWorkout, updateWorkout, deleteWorkout };
