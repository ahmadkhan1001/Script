// for(var i = 1 ; i<=5 ;i++){
//     var userMarks = prompt("Enter " + i +" Subject marks")
// }

var sub1 = 100
var sub2 = 80
var sub3 = 90
var sub4 = 50
var sub5 = 40

var userMarks = sub1+sub2+sub3+sub4+sub5
 
var percentAge = userMarks/500 * 100

if(percentAge >= 90){
    console.log("Grade A");
}else if( percentAge >= 80){
    console.log("Grade B");
}else if(percentAge >= 70){
    console.log("Grade C");
}else if( percentAge >= 60){
    console.log("Grade D");
}else if( percentAge >= 40){
    console.log("Grade E");
}else if(percentAge < 40 ){
    console.log("Grade F");
}