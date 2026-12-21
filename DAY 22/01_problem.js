let students = ["Ali" , "Ahmad" ,"Akram" ,"Aslam" ,"Awais" ,"Ayesha" , "Zoya" , "Aliya" , "Asma"]

let houses = []

for (const student of students) {
    if(student.length < 6){
        houses.push("Biblecial")
    }
    else if(student.length < 8){
        houses.push("Sindrela")
    }
    else if(student.length < 12){
        houses.push("Jaberacial")
    }
    else{
        houses.push("Humbertsel")
    }
}
console.log(houses)