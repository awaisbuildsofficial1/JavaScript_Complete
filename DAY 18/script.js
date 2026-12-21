let x = prompt("Enter First Number")
let y = prompt("Enter Second Number")
if(isNaN(x) || isNaN(y)){
    throw Error("Invalid Syntax")
}
let  sum = parseInt(x) + parseInt(y)

let a = 4
function master(){
    try {
        console.log("The sum is ",sum*a)
    } catch (error) {
        console.log("Error Hai Bhai! iss ko thek kro")
    }
    finally{
        console.log("Insane OP")
    } 
}

let n = master()
