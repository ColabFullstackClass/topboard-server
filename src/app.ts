import 'express';
import express, { Application } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import userRouter from './api/v1/routes/usersRouter';
import rootRoutes from './api/root/root.controller';

const app: Application = express();

app.use(helmet()); // this is for security, if you have questions , read it on npmjs
app.use(morgan('dev')); //this is what is causing that / 200 <time in ms> stuff youre seeung in your terminal
app.use(express.json()); //normal shi

app.use(express.urlencoded({ extended: true }));
//add all them routes here
app.use(rootRoutes); // this contains the routes localhost:port/ and localhost:port/health
app.use('/api/v1/users', userRouter);
export default app;
