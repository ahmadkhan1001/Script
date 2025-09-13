var val1 = 8
var val2 = 5
var val3 = 3

if(val1 == val2 && val2 == val3){
    console.log("Its a Equilateral Triangle");
}else if(val1 == val2 || val2 == val3 || val3 == val1){
    console.log("Its a Isosceles Triangle");
}else if(val1 != val2 && val2 != val3 && val3 != val1){
    console.log("Its a Scalene Triangle");
}