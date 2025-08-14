
//THIS WAS PAINFULLY WRITTEN BY SOLOMON NOT AI

//READ IT O, adding this in every file was not easy
// first of all, we're importing some "types" from Express.


// in typeScript, this is how we tell our code what kind of data to expect 
//watch video on ts o, im not hearing , "solomon didnt teach us"
import { Request, Response } from "express";

// Just like  normal , we're pulling in our service file.
import demoService from "../services/demo.service";

// This is just the normal classes in js you people said you understand, im looking at you Alex.
class DemoController {
  // `_:` says "this is an express `Request` object, but we're not using it."
  // `: Response` just confirms that the second parameter is an Express `Response`.
  sayHi(_: Request, res: Response) {

    const v1Hi = demoService.sayHi();
    res.status(200).json(v1Hi);
  }
}

// We're exporting a new instance of our controller.
// The `Object.freeze()` part makes sure you cant edit the class from another file
export default Object.freeze(new DemoController());
