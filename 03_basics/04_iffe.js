//IIFE(Immidiately Invoked Function Expression)
(function chai(){
    //Named IIFE
    console.log('DB CONNECTED')
})();

( () => {
    //Unnamed/Arrow IIFE
    console.log('DB2 CONNECTED')
}) ();

//IIFE with arguments
( (name) => {
    console.log(`Welcome ${name}`)
})('Tansh')