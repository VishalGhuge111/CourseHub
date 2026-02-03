import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import mongoose from 'mongoose';

export const enrollCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;

    if (!courseId) {
      return res
        .status(400)
        .json({ success: false, message: 'Please provide a course ID' });
    }

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID' });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found' });
    }

    let enrollment = await Enrollment.findOne({
      userId,
      courseId,
    });

    if (enrollment) {
      return res
        .status(400)
        .json({ success: false, message: 'Already enrolled in this course' });
    }

    enrollment = await Enrollment.create({
      userId,
      courseId,
      progress: new Map(),
    });

    res.status(201).json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserEnrollments = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const enrollments = await Enrollment.find({ userId })
      .populate('courseId')
      .sort({ enrolledAt: -1 });

    res.json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEnrollmentProgress = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { lessonId, completed } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid enrollment ID' });
    }

    if (!lessonId || typeof completed !== 'boolean') {
      return res
        .status(400)
        .json({ success: false, message: 'Please provide lessonId and completed status' });
    }

    let enrollment = await Enrollment.findById(id);

    if (!enrollment) {
      return res
        .status(404)
        .json({ success: false, message: 'Enrollment not found' });
    }

    if (enrollment.userId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: 'Not authorized to update this enrollment' });
    }

    enrollment.progress.set(lessonId, completed);
    await enrollment.save();

    res.json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};
