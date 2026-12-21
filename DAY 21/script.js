// async function sleep() {
//     return new Promise((resolve , reject)=>{
//         setTimeout(() => {
//             resolve(45)
//         }, 1000);
//     })
// }

// function sum(a , b ,c){
//     return a+b+c
// }

(async function main(){
// let a = await sleep()
// console.log(a)
// let b = await sleep()
// console.log(b)

// let [c,d,...hardwork] = [5,8,87,46,3,8]
// console.log(c,d,hardwork)

// let obj = {
//     a:5,
//     b:8,
//     c:3
// }

// let {a,b} = obj;
// console.log(a , b)
let arr = [5,8,3]
console.log(arr[0] + arr[1] + arr[2])
console.log(sum(...arr))



})()


const sleep = async()=> {
    return new Promise((resolve , reject)=>{
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

const sum = async(a , b ,c)=>{
    return a+b+c
}