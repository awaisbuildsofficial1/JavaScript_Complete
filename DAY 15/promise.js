console.log('Call of Duty Modern Warfare 4 2026');

let prom = new Promise ((resolve , reject) => {
    let a = Math.random()
    if(a < 0.5){
        reject("No Random Number Present")
    }
    else{
       setTimeout(() => {
    console.log('Are You Ready');
    resolve("Sofia")
  }, 2000); 
    }
  
})

let prom1 = new Promise ((resolve , reject) => {
    let a = Math.random()
    if(a < 0.5){
        reject("No Random Number Present")
    }
    else{
       setTimeout(() => {
    console.log('Are You Ready? or Not!');
    resolve("Infanta Sofia")
  }, 2000); 
    }
  
})

let p3 = Promise.any([prom , prom1])
p3.then((a)=>{
    console.log(a)
}).catch(e=>{
    console.log(e)
})

