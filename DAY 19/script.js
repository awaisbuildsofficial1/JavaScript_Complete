class Animal{
    constructor(name){
        this.name = name;
        console.log("Hello World of Animals")
    }
    eats(){
        console.log("Animals are Eating")
    }
    hunting(){
        console.log("Animal are hunted by the Hunter")
    }
}

class Lion extends Animal{
    eats(){
        super.eats()
        console.log("Hey There!")
    }
    constructor(name){
        super(name)
        console.log("I am Hello World of Lion!")
    }
}

let a =  new Animal("Elephant");
let b = new Lion("King of Jungle");


// class User{
//     constructor(name){
//         this.name = name;
//     }
//     get name(){
//         return this._name;
//     }
//     set name(value){
//         if(value.length < 4){
//             console.log("In which class do you Read!")
//             return;
//         }
//         this._name = value;
//     }
// }

// let User1 = new User("I am Back");
// console.log(User1.name)

// User1.name = "Mirza Returns"
// console.log(User1)