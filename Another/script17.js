var basicSalary = 50000
var grossSalary = 0
var HRA = 0
var DA = 0

if(basicSalary <=10000){
    HRA = (20/100)*basicSalary
    DA = (80*basicSalary)/100
    grossSalary = basicSalary + HRA + DA
    console.log("Gross Salary in RS",grossSalary);
}else if (basicSalary <= 20000){
    HRA = (25/100)*basicSalary
    DA = (90*basicSalary)/100
    grossSalary = basicSalary + HRA + DA
    console.log("Gross Salary in RS",grossSalary);
}else if (basicSalary > 20000){
    HRA = (30/100)*basicSalary
    DA = (95*basicSalary)/100
    grossSalary = HRA + DA + basicSalary
    console.log("Gross Salary in RS",grossSalary);
}