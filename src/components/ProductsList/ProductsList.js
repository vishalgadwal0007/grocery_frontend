const products = [
  {
    id: 1,
    name: "Banana",
    price: 50,
    category: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI3dY2qTBXlgquADoQqmmxfzR0Nu_GTts1Lw&s"
  },
  {
    id: 2,
    name: "Apple",
    price: 120,
    category: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1qDAOAxQIBsRknQ_M-ri8KEKRcc6ude6ltw&s"
  },
  {
    id: 3,
    name: "Mango",
    price: 150,
    category: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCh6DmrgLL73qrQBBkOYcumvuic0tj9GxuWg&s"
  },
  {
    id: 4,
    name: "Orange",
    price: 80,
    category: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6FC4a2s4XcKtZlFv5-VhXxlSWax5tdQGjZg&s"
  },
  {
    id: 5,
    name: "Grapes",
    price: 90,
    category: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMv7j77Rp6LoVTsAZsmZ8RARmEg_RbndvVIQ&s"
  },
  {
    id: 6,
    name: "Tomato",
    price: 40,
    category: "Vegetables",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiD3zRQwB4gfbFbAqpGK4UkEm7FVA3ys44PA&s"
  },
  {
    id: 7,
    name: "Potato",
    price: 30,
    category: "Vegetables",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJx6wfmyh8dASb4Yq9CsVu6NCVXiQxgpWIUg&s"
  },
  {
    id: 8,
    name: "Carrot",
    price: 60,
    category: "Vegetables",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsugncqmNzQhir1kTgEf6vpJwUrZ5TggWCew&s"
  },
  {
    id: 9,
    name: "Broccoli",
    price: 110,
    category: "Vegetables",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC9Is5GKPKML1TUQuzK0p6HFXZRJyR741Q4Q&s"
  },
  {
    id: 10,
    name: "Cabbage",
    price: 55,
    category: "Vegetables",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWyTaaGKD0V97IyjbWJf0qKGdih7RYBGntpw&s"
  },
  {
    id: 11,
    name: "Salmon",
    price: 450,
    category: "Seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT19FoX-zUn5QxBJESqkIFl2hMm66yc4Myt-g&s"
  },
  {
    id: 12,
    name: "Shrimp",
    price: 500,
    category: "Seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdwLWXHVF52q8pvcegf3eTXVJfyQvgWihTDA&s"
  },
  {
    id: 13,
    name: "Crab",
    price: 550,
    category: "Seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM228m65MltvfzFecY8LAWh1X9hKEHBBwv1A&s"
  },
  {
    id: 14,
    name: "Tuna",
    price: 480,
    category: "Seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62X-rMw-xUIrwtdIExlQO9WpvMJxsFhjIHg&s"
  },
  {
    id: 15,
    name: "Lobster",
    price: 700,
    category: "Seafood",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9-X04_AhP-n_gl8DPz2i92fRyRPI1IfLpNg&s"
  },
  {
    id: 16,
    name: "Chicken Breast",
    price: 250,
    category: "Meat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWYsr7cGp8HmMvu9n8KCuSmjWs26zpHDG3dA&s"
  },
  {
    id: 17,
    name: "Beef",
    price: 600,
    category: "Meat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-vVoi9lNzf3WaVV2cAHQSFcBqQtZu4pPWaw&s"
  },
  {
    id: 18,
    name: "Lamb",
    price: 650,
    category: "Meat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2wUrcw26NeHuCT-cf2WwdsymXMFGtSz6q8Q&s"
  },
  {
    id: 19,
    name: "Turkey",
    price: 400,
    category: "Meat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRD3Sji6YLv8jN3vJHEqBCXCjTDi6KZoeMfQ&s"
  },
  {
    id: 20,
    name: "Duck",
    price: 450,
    category: "Meat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHe4Y6v8UzX_k26sJHZtwEccbW-B_15A2e_w&s"
  },
  {
    id: 21,
    name: "Milk",
    price: 60,
    category: "Dairy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNQzqYckfkqm1t7iq7umW31N1VTH4x6DHjNg&s"
  },
  {
    id: 22,
    name: "Cheese",
    price: 180,
    category: "Dairy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCpq-2HhlvfT40YqX1kOSMgmYoFdXFPXf8XA&s"
  },
  {
    id: 23,
    name: "Butter",
    price: 120,
    category: "Dairy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnX-NkFFZm3myuS2AwnmK3XtHhTmo1uvJjTw&s"
  },
  {
    id: 24,
    name: "Yogurt",
    price: 90,
    category: "Dairy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSYJPgj7KrTxO1j5yHY6ZASOk5Rg954qA7vA&s"
  },
  {
    id: 25,
    name: "Cream",
    price: 100,
    category: "Dairy",
    image: "https://png.pngtree.com/png-vector/20230426/ourmid/pngtree-skin-care-transparent-face-cream-png-image_6728185.png"
  }
];

export default products