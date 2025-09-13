var val1  = "No"
var val2  = "Yes"

if(val1 === "Yes" && val2 === "No" ){
    console.log("Alarm Triggerd")
}else if (val1 === "No" && val2 === "Yes"){
    console.log("Alarm Triggerd")
}else if(val1 === "Yes" && val2 === "Yes"){
    console.log("Alarm Triggerd")
}else if(val1 === "No" && val2 === "No"){
    console.log("All Safe")
}