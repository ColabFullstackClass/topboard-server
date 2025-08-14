//this was painfully written by solomon not ai

//read it o, even though it looks simple, i still wrote it with my fingers 

// this is a class. yes, the same kind you saw in javascript.  
// calm down, it’s not that deep.
class Demoservice {
   
   // this is the constructor.  
   // it’s currently empty, but if we want to do setup , add it here
   constructor() {
     // nothing  here yet
   }
 
   // if i need to explain this part, ive failed as an instructor,


   sayHi(): string {
     return 'topboard api version1 says hi there ';
   }
 }
 

 // `object.freeze()` means you can’t start changing the methods and properties from outside the class.  
 export default Object.freeze(new Demoservice());
 