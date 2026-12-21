async function getData(){
    return new Promise ((resolve, reject) => {
      setTimeout(() => {
        resolve(455)
      }, 4000);
    })
}
 async function getData() {
//     let a = await fetch('https://jsonplaceholder.typicode.com/todos/1')
//     let data = await a.json()
//     return data

let x = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
  method: 'PATCH',
  body: JSON.stringify({
    title: 'foo',
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
let data = await x.json()
return data
 }


async function master() {
    
console.log("Assume it! there is working")
console.log("Doing some other tasks")
console.log("Get data from server")
let data = await getData()
// Async/ Await
console.log(data)
console.log("Process Data")
console.log("Doing next tasks")
}
master()
// data.then((val)=>{
// console.log(data)
// console.log("Process Data")
// console.log("Doing next tasks")
// })