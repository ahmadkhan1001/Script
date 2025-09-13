var units = 200
var bill = 0

if(units<=50){
    bill = units *  0.5
}else if(units >50 && units <=150){
    bill = units *  0.75
}else if(units >150 && units <= 250){
    bill = units *  1.20
}else if(units>250){
    bill = units *  1.50
}

var surCharge = 0.20 * bill
var totalBill = surCharge + bill

console.log("Total Bill is " + totalBill);