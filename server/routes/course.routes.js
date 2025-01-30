import { Router } from 'express';
import { getAllCourses, getLecturesByCourseId, createCourse, updateCourse, deleteCourse, addLectureToCourseById, deleteLectureFromCourse } from '../controllers/course.controller.js';
import { isLoggedIn, authorizedRoles, authorizedSubscriber } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/multer.middleware.js';

const router = Router();

router
    .route('/')
    .get(getAllCourses)
    .post(
        isLoggedIn,
        authorizedRoles('ADMIN'),
        upload.single('thumbnail'),
        createCourse
    );

router
    .route('/:courseId')
    .get(
        isLoggedIn,
        authorizedSubscriber, 
        getLecturesByCourseId
    )
    .put(
        isLoggedIn,
        authorizedRoles('ADMIN'),
        updateCourse
    )
    .delete(
        isLoggedIn,
        authorizedRoles('ADMIN'),
        deleteCourse
    )
    .post(
        isLoggedIn,
        authorizedRoles('ADMIN'),
        upload.single('lecture'),
        addLectureToCourseById
    );

router
    .route('/:courseId/:lectureId')
    .delete(
        isLoggedIn,
        authorizedRoles('ADMIN'), 
        deleteLectureFromCourse
    )

export default router;