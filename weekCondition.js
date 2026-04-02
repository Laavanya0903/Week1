// Launch Browser (if-else)
    function launchBrow(browserName){
        if(browserName === "Chrome")
        {
            console.log("The launched browser:" +browserName)
        }
        else if(browserName === "firefox")
        {
            console.log("The other launched browser:" +browserName)
        }
    }
    
    launchBrow("firefox")
    launchBrow("Chrome")
    
//  Switch case
function runTests(testType){
switch(testType)
{
case "Sanity":
    console.log("Running sanity")
    break
case "Smoke":
    console.log("Running smoke")
    break
case "Regression":
     console.log("Running regression")
     break
default :
     console.log("Running smoke & sanity")

}
}
runTests("Smoke")
runTests("Regression")
runTests("build")
