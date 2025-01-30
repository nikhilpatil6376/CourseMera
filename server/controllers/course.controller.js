import AppError from "../utils/appError.js";
import Course from "../models/course.model.js";
import cloudinary from 'cloudinary';
import fs from 'fs/promises';
import path from "path";

export const getAllCourses = async (req, res, next) => {
    try{
        const courses = await Course.find({}).select('-lectures');
        res.status(200).json({
            success: true,
            message: "All courses",
            courses
        })
    } catch (e) {
        return next(
            new AppError(e.message, 500)
        )
    }
};

export const getLecturesByCourseId = async (req, res, next) => {
    try {
        const { courseId } = req.params;

        if (!courseId) {
            return next(new AppError('Course ID is required', 400));
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return next(new AppError('Invalid course ID', 400));
        }

        res.status(200).json({
            success: true,
            message: "Course lectures fetched successfully!",
            lectures: course.lectures
        });

    } catch (e) {
        return next(new AppError(e.message, 500));
    }
};


export const createCourse = async (req, res, next) => {
    try {
        const { title, description, category, createdBy } = req.body;

        if(!title || !description || !category || !createdBy) {
            return next( new AppError('All fields are required', 400))
        }

        const course = await Course.create({
            title, 
            description, 
            category, 
            createdBy,
            thumbnail: {
                public_id: 'DUMMY_ID',
                secure_url: 'DUMMY_URL'
            },
        });

        if(req.file) {
            const result = await cloudinary.v2.uploader.upload(req.file.path, {
                            folder: 'lms',
                            width: 250,
                            height: 250,
                            gravity: 'faces',
                            crop: 'fill'
        });

        if(result) {
            course.thumbnail.public_id = result.public_id;
            course.thumbnail.secure_url = result.secure_url;

            //remove file from local server
            fs.rm(`uploads/${req.file.filename}`);
        }

        await course.save();

        res.status(200).json({
            success: true,
            message: 'Course created successfully!',
            course
        })
        }
    } catch (e) {
        return next(
            new AppError(e.message, 500)
        )
    }
};

export const updateCourse = async (req, res, next) => {
    try {
        const { courseId } = req.params;

        const course = await Course.findByIdAndUpdate(
            courseId,
            {
                $set: req.body
            },
            {
                runValidator: true
            }
        )

        if(!course) {
            return next(
                new AppError('Course does not exist', 400)
            )
        }

        res.status(200).json({
            success: true,
            message: 'Course updated successfully!',
            course
        })

    } catch (e) {
        return next(
            new AppError(e.message, 500)
        )
    }
};

export const deleteCourse = async (req, res, next) => {
    try {
        const { courseId } = req.params;
        
        const course = await Course.findById(courseId);

        if(!course) {
            return next(
                new AppError('Course does not exist with given id', 500)
            )
        }

        await Course.findByIdAndDelete(courseId);
        
        res.status(200).json({
            success: true,
            message: 'Course deleted successfully!'
        })

    } catch (e) {
        return next(
            new AppError(e.message, 500)
        )
    }
};

export const addLectureToCourseById = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        const { courseId } = req.params;

        if (!title || !description) {
            return next(new AppError('All fields are required', 500));
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return next(new AppError('Course with given id does not exist!', 400));
        }

        const lectureData = {
            title,
            description,
            lecture: {},
        };

        if (req.file) {
            const fileExt = path.extname(req.file.originalname).toLowerCase();
            const isVideo = [".mp4", ".mov", ".avi", ".mkv", ".webm"].includes(fileExt);

            const result = await cloudinary.v2.uploader.upload(req.file.path, {
                folder: 'lms',
                resource_type: isVideo ? "video" : "image", // Set resource type based on file type
            });

            if (result) {
                lectureData.lecture.public_id = result.public_id;
                lectureData.lecture.secure_url = result.secure_url;
            }

            //remove file from local server
            fs.rm(`uploads/${req.file.filename}`);
        }

        course.lectures.push(lectureData);
        course.numbersOfLectures = course.lectures.length;

        await course.save();

        res.status(200).json({
            success: true,
            message: 'Lecture added successfully!',
            course
        });

    } catch (e) {
        return next(new AppError(e.message, 500));
    }
};

export const deleteLectureFromCourse = async (req, res, next) => {
    try {
        const { courseId, lectureId } = req.params;

        if (!courseId || !lectureId) {
            return next(new AppError('Course ID and Lecture ID are required', 400));
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return next(new AppError('Course not found with given ID', 404));
        }

        const lectureIndex = course.lectures.findIndex(lecture => lecture._id.toString() === lectureId);
        
        if (lectureIndex === -1) {
            return next(new AppError('Lecture not found in this course', 404));
        }

        const lectureToDelete = course.lectures[lectureIndex];

        if (lectureToDelete.lecture.public_id) {
            await cloudinary.v2.uploader.destroy(lectureToDelete.lecture.public_id, {
                resource_type: "video"
            });
        }

        course.lectures.splice(lectureIndex, 1);
        course.numbersOfLectures = course.lectures.length;

        await course.save();

        res.status(200).json({
            success: true,
            message: 'Lecture deleted successfully!',
            course
        });

    } catch (e) {
        return next(new AppError(e.message, 500));
    }
};
