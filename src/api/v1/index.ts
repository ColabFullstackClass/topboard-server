//this is where we are collecting the v1 routes

import { Router } from 'express';
import demoRouter from './routes/demo.routes';

// we want our apis to be localhost:port/api/v1/endpoints
//the v1 is versioning it, so we can have v1 and so on

const v1Routes = Router();
v1Routes.use(demoRouter);
//localhost:port/api/v1/blahblahblah
//this demo router is the / part (the part after the v1)
export default v1Routes;

//this continues in the index.ts in the root
