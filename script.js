//SECTION-1
// const laptop={
//   brand:"hp",
//   price:25000,
//   start:function(){
//     console.log("laptop started")
//   },
//   newprice:function(){
//     this.price=this.price+this.price*0.1;
//     console.log(`new price is: ${this.price}`);

//   }
// }

// laptop.newprice()

// class Laptop{


//   constructor(brand,price){
//     this.brand=brand;
//     this.price=price;
//   }
//  start(){
//   console.log("laptop started")

//  }

//  newprice(){
//   this.price=this.price+this.price*0.1;
//   console.log(`laptop new price ${this.price}`)
//  }

// }

// let lap1=new Laptop("acer",100000);
// lap1.newprice();

// let lap2=new Laptop("dell",35000);
// lap2.newprice();

// let lap3=new Laptop("hp",25000);
// lap3.newprice();


//SECTION-2
// class Employee{
// constructor(name,salary){
//   this.name=name;
//   this.salary=salary;
// }

// printname(){//you cannot take the same name fucntion name as of properties like name(){}
//   console.log(this.name)
// }
// printsalary(){
//   console.log(this.salary)
// }
// }


// let employee1=new Employee("gunjeet",1500000)
// let employee2=new Employee("Kushpinder",1500000)
// employee1.printname();
// employee2.printname();
// employee1.printsalary();
// employee2.printsalary();


//SECTION-3

// class BankAccount{
//   constructor(accountHolderName,balance){
//   this.accountHolderName=accountHolderName;
//   this.balance=balance;
  
//   }
 
//   deposit(amount){
//     this.balance=this.balance + amount;
//     console.log(`increased balance ${this.balance}`);
//   }
// }

// let user1=new BankAccount("gunjeet",25000);
// let user2=new BankAccount("gun",28000);

// user1.deposit(75000);
// user2.deposit(5668);

//SECTION-4

// let profile= {
//   username:"gunjeet",
//   printName: function(){
//     console.log(this.username);
//   }

// }

// let gun=profile.printName.bind(profile);
// gun();


//Section-5


  // function Vehicle(type,wheels){
  //   this.type=type;
  //   this.wheels=wheels;
     

  //   this.dataprint=function(){
     
  //     console.log(`type of vehicle is ${this.type} and no. of wheels is ${this.wheels}`
        
  //     )
  
  //   }

    
// Vehicle.prototype.dataprint=function(){
//   console.log(`type of vehicle is ${this.type} and no. of wheels is ${this.wheels}`)
  


// }

  // }







// let v1=new Vehicle("car",4);
// let v2=new Vehicle("bike",2);
// let v3=new Vehicle("car",5);
// let v4=new Vehicle("bike",6);
// let v5=new Vehicle("car",8);
// let v6=new Vehicle("bike",1);
// v2.dataprint();
// v1.dataprint();
// v3.dataprint();
// v4.dataprint();
// v5.dataprint();

// console.log(v1.dataprint===v2.dataprint)

//SECTION-6

// let obj1={
//   brand:"BMW",
// }
// let obj2={
//   brand:"Mercedez"
// }
// function ShowBrand(){
//   console.log(this.brand);

// }




// ShowBrand.call(obj1);
// ShowBrand.call(obj2);


//SECTION-7

// function show(city,role){
//   console.log(`person named ${this.name} lives in ${city} and has role ${role}`)

// }

// let obj={
//   name:"gunjeet"
// }

// show.apply(obj,["chandigarh", "web developer"])


//SECTION-8

// function greet(a ,b,c){
//   console.log(`hello ${this.name} ${a},${b},${c}`)
// }

// let obj={
//   name:"gunjeet"
// }

// func=greet.bind(obj,1,2,3);
// func();