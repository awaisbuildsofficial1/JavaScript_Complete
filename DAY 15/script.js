console.log("Call of Duty modern warfare 2 2022")
console.log("Resident Evil 9 Reqieum")

setTimeout(() => {
    console.log("You are a Good Person")
}, 1);

console.log("Pakistan Zindabad")

const fn = ()=>{
    console.log("Insane OP")
}
const callback = (arg , fn) => {
  console.log(arg)
  fn()
}

const loadScript = (src, callback) => {
  let sc = document.createElement("script")
  sc.src = src;
  sc.onload = callback("Leonar" ,fn)
  document.head.append(sc)
}

loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js" ,callback )
