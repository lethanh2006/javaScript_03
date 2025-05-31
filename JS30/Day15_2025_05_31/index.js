// class Student{
//     constructor(id,name,email,age){
//         this.id = id;
//         this.name = name;
//         this.email = email;
//         this.age = age;
//     }
//     displayInfo () {
//         console.log(`ID: ${this.id}`);
//         console.log(`Name: ${this.name}`);
//         console.log(`Email: ${this.email}`);
//         console.log(`Age: ${this.age}`);
//     }
// }

// const student1 = new Student(1,"thanh","h@gmail.com",20);
// const student2 = new Student(2,"ttttt","d@gmail.com",30);
// student1.displayInfo();
// student2.displayInfo();
// bai2 
// class Employee{
//     constructor(name,position,baseSalary,workingDays){
//         this.name = name;
//         this.position = position;
//         this.baseSalary = baseSalary;
//         this.workingDays = workingDays;
//     }
    
//     calculateSalary() {
//         return this.baseSalary * this.workingDays;
//     }
//     show() {
//         console.log(`Name: ${this.name}`);
//         console.log(`Position: ${this.position}`);
//         console.log(`BaseSalary: ${this.baseSalary}`);
//         console.log(`WorkingDays: ${this.workingDays}`);
//     }
// }
// const employee1 = new Employee("Le van c","Deve",500,22);
// employee1.show();
bai3

class Product {
    constructor(id, name, price, quantity) {
      this.id = id;
      this.name = name;
      this.price = price;
      this.quantity = quantity;
    }
  }
  

  const products = [];
  

  function addProduct(id, name, price, quantity) {
    const newProduct = new Product(id, name, price, quantity);
    products.push(newProduct);
  }
  

  function totalInventoryValue() {
    return products.reduce((total, product) => total + product.price * product.quantity, 0);
  }

  function findMostExpensiveProduct() {
    if (products.length === 0) return null;
    return products.reduce((maxProduct, product) => (product.price > maxProduct.price ? product : maxProduct));
  }
  

  addProduct(1, 'Sản phẩm A', 100, 10);
  addProduct(2, 'Sản phẩm B', 200, 5);
  addProduct(3, 'Sản phẩm C', 150, 7);
  
  console.log('Tổng giá trị hàng tồn kho:', totalInventoryValue()); 
  
  const expensiveProduct = findMostExpensiveProduct();
  console.log('Sản phẩm có giá cao nhất:', expensiveProduct);
  