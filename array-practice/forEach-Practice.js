const giftsObj = [
  { id: 1, name: "Wrist Watch", category: "Accessories", price: 2500 },
  { id: 2, name: "Perfume", category: "Fragrance", price: 1800 },
  { id: 3, name: "Leather Wallet", category: "Accessories", price: 1500 },
  { id: 4, name: "Bluetooth Speaker", category: "Electronics", price: 3500 },
  { id: 5, name: "Coffee Mug", category: "Home Decor", price: 500 },
  { id: 6, name: "Photo Frame", category: "Home Decor", price: 700 },
  { id: 7, name: "Gift Card", category: "Voucher", price: 1000 },
  { id: 8, name: "Headphones", category: "Electronics", price: 2800 },
  { id: 9, name: "Teddy Bear", category: "Toys", price: 900 },
  { id: 10, name: "Smart Pen", category: "Stationery", price: 1200 }
];

// giftsObj.forEach(function(value, i){
//     console.log(value, i);

// })

const result = giftsObj.map(function(value, i){
    //return value.name.toUpperCase();
    return value.category.toUpperCase();
})
console.log(result);




const gifts = ["Wrist Watch",
    "Perfume",
    "Leather Wallet",
    "Bluetooth Speaker",
    "Coffee Mug",
    "Photo Frame",
    "Gift Card",
    "Headphones",
    "Teddy Bear",
    "Smart Pen",
]

