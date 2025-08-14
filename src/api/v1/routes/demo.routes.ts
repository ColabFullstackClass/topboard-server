import { Router } from 'express';
//im not even trying to explain this file, if you dont understand this, just leave fullstack
import demoController from '../controllers/demo.controller';

const demoRouter: Router = Router();
demoRouter.get('/', demoController.sayHi);

export default demoRouter;

//toh this is where it gets weird, from here move to that index.ts file you'll see in
