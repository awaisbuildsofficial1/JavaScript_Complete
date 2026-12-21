console.log("Are you Okey")

let a =0
for(i=0;i<=100;i++){
    console.log(i)
}

// For in loop

let obj = {
    Name:"Awais Mirza",
    Role:"Java Full Stack Developer",
    Salary:"$5000 per week"
}

for (const key in obj) {
    const element = obj[key];
    console.log( key,element)  
}

// for of loop

for (const e of "Awais") {
    console.log(e)
}

// while loop

let i =0;
while (i<=10) {
    console.log(i);
    i++;
}

let i =0;
do {
    console.log(i)
    i++;
} while (i<=10);