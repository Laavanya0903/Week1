function checkPalindrome(str){
let chars = str.split("")
let reversed = ""
for (let i=chars.length - 1; i >=0; i--){
    reversed += chars[i]
}
console.log("The reversed string is:" + reversed)
if(str === reversed){
 console.log("The reversed num is palindrome:" + reversed)
}
else{
    console.log("The reversered num is not palindrome:" + reversed)
}
}
checkPalindrome("WOW")
checkPalindrome("SUPER")
