import AppError from '../utils/appError.js';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const isLoggedIn = function(req, res, next) {
    const { token } = req.cookies;

    if(!token) {
        return next(new AppError('Unauthenticated, please login', 401));
    }

    const tokenDetails = jwt.verify(token, process.env.JWT_SECRET);

    if(!tokenDetails){
        return next(new AppError('Unauthenticated, please login', 401));
    }

    req.user = tokenDetails;

    next();
}

const authorizedRoles = (...roles) => async (req, res, next) => {
    const token = req.cookies.token;

    // Decode the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch the user from the database
    const user = await User.findById(decoded.id);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    const currentRole = user.role;

    if(!roles.includes(currentRole)) {
        return next(
            new AppError('You do not have permission to access this route',403)
        )
    }
    
    next();
}

const authorizedSubscriber = async (req, res, next) => {
    const token = req.cookies.token;

    // Decode the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch the user from the database
    const user = await User.findById(decoded.id);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    const subcriptionStatus = user.subscription.status;
    const currentRole = user.role;

    if(currentRole !== 'ADMIN' && subcriptionStatus !== 'active' ){
        return next(
            new AppError(
                'Please subscribe to access this route', 403
            )
        )
    }
    
    next();
}

 export {
    isLoggedIn,
    authorizedRoles,
    authorizedSubscriber
 };