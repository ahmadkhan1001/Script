var playerOne = "Scissor"
var playerTwo = "Rock"

if(playerOne == playerTwo ){
    console.log("it's a tie")
}else if(playerOne === "Rock" && playerTwo === "Scissor" ){
    console.log("playerOne win")
}else if(playerOne === "Scissor" && playerTwo === "Rock" ){
    console.log("playerTwo win")
}else if(playerOne === "Paper" && playerTwo === "Scissor" ){
    console.log("PlayerTwo Win")
}else if(playerOne === "Scissor" && playerTwo === "Paper" ){
    console.log("PlayerOne Win")
}else if(playerOne === "Paper" && playerTwo === "Rock"){
    console.log("playerOne win")
}else if(playerOne === "Rock" && playerTwo === "Paper"){
    console.log("playerTwo win")
}