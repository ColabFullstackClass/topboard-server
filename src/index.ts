import { Router } from "express";
import v1Routes from "./api/v1";
const appRoutes: Router = Router();

//'notice this is preifxed with v1'  means we now how the v1 part of out localhost:port/api/v1/blahblahblah
appRoutes.use("/v1", v1Routes);

export default appRoutes;

//this defines all the app routes, we will add in app.ts
//not server.ts becasue app contains all express config
