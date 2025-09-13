var pass = "pasa1"

if(pass.length>=8 ){
    console.log("Strong Password")
}else if (pass.length >5 && pass.length <=7 ){
    console.log("Moderate Password")
}else if(pass.length <=5 ){
    console.log("Weak Password")
}