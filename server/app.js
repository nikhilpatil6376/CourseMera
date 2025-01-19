import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRoutes from './routes/user.routes.js';
import courseRoutes from './routes/course.routes.js';
import paymentRoutes from './routes/payment.routes.js'
import contactRoute from './routes/contact.routes.js';
import errorMiddleware from "./middlewares/error.Middleware.js";
import morgan from 'morgan';

const app = express();

app.use(express.json());

app.use(cors({
    origin: [process.env.FRONTEND_URL],
    credentials: true
}));

app.use(morgan('dev'));

app.use(cookieParser());

app.use('/ping', (req, res) => {
    res.send('Pong');
});

app.use('/api/v1/user', userRoutes);
app.use('/api/v1/courses', courseRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/contact', contactRoute);

app.all('*', (req, res) => {
    res.status(404).send('OPPS!! 4040 page not found');
});

app.use(errorMiddleware);

export default app;