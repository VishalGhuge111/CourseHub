import Course from '../models/Course.js';
import mongoose from 'mongoose';

export const getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

export const getCourseBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const course = await Course.findOne({ slug });

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found' });
    }

    res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const { title, slug, description, price, category, difficulty, thumbnailUrl, lessons } =
      req.body;

    if (!title || !slug || !description || price === undefined || !category || !difficulty || !thumbnailUrl) {
      return res
        .status(400)
        .json({ success: false, message: 'Please provide all required fields' });
    }

    const course = await Course.create({
      title,
      slug,
      description,
      price,
      category,
      difficulty,
      thumbnailUrl,
      lessons: lessons || [],
    });

    res.status(201).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID' });
    }

    let course = await Course.findById(id);

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found' });
    }

    course = await Course.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID' });
    }

    const course = await Course.findByIdAndDelete(id);

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found' });
    }

    res.json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
