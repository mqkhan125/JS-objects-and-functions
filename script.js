// ✅ Qno.1 — Create an object, add a property, delete one, and print all key-value pairs.
let person1 = {
  name: "Qasim",
  age: 23,
  password: 12345678,
};

person1.email = "qasim@gmail.com";
delete person1.password;

for (let key in person1) {
  console.log(`Value of ${key} is ${person1[key]}`);
}

// ✅ Qno.2 — Write a function that takes an object and returns the full name.
let nameObj = {
  FName: "Muhammad",
  MidName: "Qasim",
  LName: "Khan",
};

let getFullName = (param) => {
  return `My FullName is ${param.FName} ${param.MidName} ${param.LName}`;
};

let fullName = getFullName(nameObj);
console.log(fullName);

// ✅ Qno.3 — Show difference between modifying and reassigning an object inside a function.
function modify(obj) {
  obj.name = "Ali";
}

let person2 = { name: "Qasim" };
modify(person2);
console.log(person2.name); // Output: Ali (modified)

function reassign(obj) {
  obj = { name: "Poor" };
}

let person3 = { name: "Rich" };
reassign(person3);
console.log(person3.name); // Output: Rich (unchanged)

// ✅ Qno.4 — Demonstrate object reference (pass by reference).
let user1 = { name: "Fajar", pass: 12345 };
let user2 = user1;
user2.pass = 54321;

console.log(user1.name, user1.pass);
console.log(user2.name, user2.pass);

// ✅ Qno.5 — Demonstrate closure in JavaScript.
function outer() {
  let count = 0;
  console.log("Outer scope");

  return function inner() {
    count++;
    console.log(count);
    console.log("Inner scope");
  };
}

let counterFunc = outer();
counterFunc();
counterFunc();
counterFunc();
counterFunc();

// ✅ Qno.6 — Demonstrate pass by value in primitive types.
function update(num) {
  num = 2;
}

let num1 = 4;
update(num1);
console.log(num1); // 4

// ✅ Qno.7 — Show difference between value copying for primitives.
let x = 5;
let y = x;
console.log(x, y);

y = x + 5;
console.log(x, y);

// ✅ Qno.8 — Find the number of keys in an object.
let personInfo = {
  name: "Arbaz",
  age: 34,
  city: "KPK",
};

let totalKeys = Object.keys(personInfo).length;
console.log(totalKeys);

// ✅ Qno.9 — Return array of user names having role "Admin".
const usersArr = [
  { name: "a", role: "Admin" },
  { name: "b", role: "Owner" },
  { name: "c", role: "Admin" },
];

let getAdmins = (arr) => {
  return arr.filter((item) => item.role === "Admin").map((item) => item.name);
};

let adminUsers = getAdmins(usersArr);
console.log(adminUsers);

// ✅ Qno.10 — Search products by keyword (case-insensitive).
let productList = [
  { id: 1, name: "iPhone 14" },
  { id: 2, name: "Samsung Galaxy" },
  { id: 3, name: "Google Pixel" },
  { id: 4, name: "Poco M24" },
  { id: 5, name: "Apple M2" },
];

const searchProducts = (products, keyword) => {
  let filtered = products.filter((item) =>
    item.name.toLowerCase().includes(keyword.toLowerCase())
  );
  console.log(filtered);
};

searchProducts(productList, "iPhone 14");

// ✅ Qno.11 — Group comments by postId.
let commentList = [
  { postId: 1, comment: "Great post!" },
  { postId: 2, comment: "Thanks!" },
  { postId: 3, comment: "Very helpful" },
  { postId: 4, comment: "Congratulations" },
  { postId: 3, comment: "Wow! Fantastic!" },
];

const groupByPost = (comments) => {
  let grouped = {};
  comments.forEach((item) => {
    if (grouped[item.postId]) grouped[item.postId].push(item.comment);
    else grouped[item.postId] = [item.comment];
  });
  console.log(grouped);
};

groupByPost(commentList);

// ✅ Qno.12 — Convert object into query string.
const queryParams = { search: "laptop", page: 28, sort: "price" };
let queryString = Object.entries(queryParams)
  .map(([key, value]) => `${key}=${value}`)
  .join("&");
console.log(queryString); // "search=laptop&page=28&sort=price"

// ✅ Qno.13 — Demonstrate shallow copy of an object.
let socialMedia = {
  name: "Qasim",
  age: 23,
  social: {
    facebook: "www.facebook.com",
    account1: 1,
    account2: 2,
  },
  twitter: {
    path: "www.twitter.com",
    account: 3,
  },
  free: {
    youtube: "www.youtube.com",
  },
};

let shallowCopy = { ...socialMedia };
shallowCopy.social.facebook = "changed";
console.log(socialMedia);
console.log(shallowCopy);

// ✅ Qno.14 — Demonstrate deep copy using JSON.
let deepCopyJson = JSON.parse(JSON.stringify(socialMedia));
deepCopyJson.free.youtube = "changed";
console.log(deepCopyJson);
console.log(socialMedia);

// ✅ Qno.15 — Write your own recursive deep copy function.
let deepPerson = {
  name: "Qasim",
  age: 23,
  social: {
    facebook: {
      account1: "qasim@gmail.com",
      account2: "qasim2@gmail.com",
    },
  },
  twitter: {
    path: "www.twitter.com",
    account: 3,
  },
  free: {
    youtube: "www.youtube.com",
    user: [1, 2, 3, 4, 5],
  },
};

function makeDeepCopy(obj) {
  if (typeof obj !== "object" || obj === null) {
    return obj;
  }

  let copiedValue = Array.isArray(obj) ? [] : {};
  let keys = Object.keys(obj);

  for (let i = 0; i < keys.length; i++) {
    copiedValue[keys[i]] = makeDeepCopy(obj[keys[i]]);
  }
  return copiedValue;
}

let copiedPerson = makeDeepCopy(deepPerson);
copiedPerson.social.facebook.account1 = "changed";

console.log(deepPerson.social.facebook.account1);
console.log(copiedPerson.social.facebook.account1);
console.log(deepPerson.free.user);
