var userInput = "12345";

if (
  (userInput >= "a" && userInput <= "z") ||
  (userInput >= "A" && userInput <= "Z")
) {
  console.log("Its Alphabet");
} else if (userInput >= "0" && userInput <= "9") {
  console.log("Its Number");
} else {
  console.log("Special Character");
}