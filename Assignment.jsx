import React, { useState } from "react";



function EmployeeList() {
{/**21.1  Create employee data (array of objects) in state and display in UI */}
  const [employees, setEmployees] = useState([
    { name: "Ravi", age: 25, salary: 30000, designation: "Developer" },
    { name: "Anita", age: 28, salary: 40000, designation: "Tester" },
    { name: "Kiran", age: 30, salary: 50000, designation: "Manager" }
  ]);

{/**  21.2 Create a product object in state, update 2 properties & display data */}
  const [product, setProduct] = useState({
    name: "Mobile",
    price: 15000,
    brand: "Samsung",
    stock: true
  });

  const updateProduct = () => {
    setProduct({
      ...product,
      price: 18000,
      stock: false
    });
  };


//Task 22: 1. Create an array of object and update its second index (2) 2. Create an object, update it's 2 property values 3. Practice all data types for state variable
const [count, setCount] = useState(10); 
const [name, setName] = useState("Ira"); 
const [isActive] = useState(true); 
const [items, setItems] = useState(["Pen", "Book", "Pencil"]); 
const [user, setUser] = useState({ city: "Hyderabad", pin: 500001 }); 
const updateArray = () => { const newItems = [...items]; 
   newItems[2] = "Notebook"; 
   setItems(newItems); };








  return (
    <div>
      {/** 21.1 Create employee data (array of objects) in state and display in UI */}
      <h3>Employee Details</h3>

      {employees.map((emp, index) => (
        <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" , backgroundColor:"cyan" }}>
          <p>Name: {emp.name}</p>
          <p>Age: {emp.age}</p>
          <p>Salary: {emp.salary}</p>
          <p>Designation: {emp.designation}</p>
        </div>
      ))}

<hr/>
{/**  21.2 Create a product object in state, update 2 properties & display data */}
      <h3>Product Details</h3>

      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>
      <p>Brand: {product.brand}</p>
      <p>In Stock: {product.stock ? "Yes" : "No"}</p>

      <button onClick={updateProduct}>Update Product</button>
  
  <hr/>
   {/**Task 22: 1. Create an array of object and update its second index (2) 2. Create an object, update it's 2 property values 3. Practice all data types for state variable */}
     <p>Number: {count}</p>
      <p>String: {name}</p> 
      <p>Boolean: {isActive.toString()}</p>
       <p>Array: {items.join(", ")}</p>
        <p>Object: {user.city}</p> 
        <button onClick={updateArray}>Update Array Index 2</button> 

<hr/>
 {/**  Task 23: Headers, footer, cards, accordion, carousel with material ui */}
   <h3>Header</h3>
      <div style={{ border: "1px solid black", padding: "10px", width: "200px",backgroundColor:"yellow" }}>
        <h4>Card</h4>
        <p>This is a simple card</p>
      </div>

      <p>Accordion (Static)</p>
      <details>
        <summary>Click here</summary>
        <p>Accordion content</p>
      </details>

      <h4>Footer</h4>

<hr/>
  


    </div>
  );
  }



export default EmployeeList;
