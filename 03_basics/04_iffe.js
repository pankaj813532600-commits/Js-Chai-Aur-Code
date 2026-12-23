//IIFE(Immidiately Invoked Function Expression)
(function chai(){
    console.log('DB CONNECTED')
})();

( () => {
    console.log('DB2 CONNECTED')
}) ();

//IIFE with arguments
( (name) => {
    console.log(`Welcome ${name}`)
})('Tansh')