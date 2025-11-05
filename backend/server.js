import express from "express";
import cors from "cors";
import path from "path"; 

const app = express();
app.use(cors());
app.use(express.json());


const __dirname = path.resolve();
app.use("/images", express.static(path.join(__dirname, "frontend/public/images")));


const products = [
  {
    id: "p1",
    title: "Cotton T-Shirt",
    price: 299,
    category: "Clothing",
    description: "Soft and stylish cotton T-shirt for everyday wear.",
    image: "/images/T-shirt.jpg"
  },
  {
    id: "p2",
    title: "Denim Jeans",
    price: 799,
    category: "Clothing",
    description: "Classic blue denim jeans with a comfortable fit.",
    image: "/images/jeans.jpg"
  },
  {
    id: "p3",
    title: "Electric Kettle",
    price: 999,
    category: "Electricals",
    description: "1.5L stainless steel kettle with auto shut-off feature.",
    image: "/images/kettle.jpg"
  },
  {
    id: "p4",
    title: "LED Table Lamp",
    price: 649,
    category: "Electricals",
    description: "Energy-efficient LED lamp with adjustable brightness.",
    image: "/images/lamp.jpg"
  },
  {
    id: "p5",
    title: "Wireless Headphones",
    price: 1999,
    category: "Devices",
    description: "Bluetooth headphones with long battery life and deep bass.",
    image: "/images/headphones.jpg"
  },
  {
    id: "p6",
    title: "Smart Watch",
    price: 2499,
    category: "Devices",
    rating: 4.5,
    description: "Smartwatch with heart rate monitor and step tracker.",
    image: "/images/smartwatch.jpg"
  },
  {
    id: "p7",
    title: "Leather Wallet",
    price: 499,
    category: "Accessories",
    rating: 4.2,
    description: "Premium leather wallet with multiple card slots.",
    image: "/images/wallet.jpg"
  },
  {
    id: "p8",
    title: "Sunglasses",
    price: 699,
    category: "Accessories",
    rating: 4.0,
    description: "UV-protected sunglasses for men and women.",
    image: "/images/sunglasess.jpg"
  },
   {
    id: "p9",
    title: "Lipstick Set",
    price: 449,
    category: "Accessories",
    ratting: 4.3,
    description: "The star power Kay beauty lipsticks for womens.",
    image: "/images/lipstick.jpg"
  },
  {
    id: "p10",
    title: "Lehanga for brides",
    price: 449,
    category: "Accessories",
    rating: 4,
    description: "A traditional bridal lehanga with intricate embroidery.",
    image: "/images/lehanga.jpg"
  },
  {
    id: "p11",
    title: "Shoes",
    price: 449,
    category: "Accessories",
    rating: 4.1,
    description: "Comfortable and stylish shoes for all occasions.",
    image: "/images/shoes.jpg"
  },
  {
    id: "p12",
    title: "Ladies Purse",
    price: 449,
    category: "Accessories",
    rating: 4.5,
    description: "Elegant purse for ladies with spacious compartments.",
    image: "/images/purse.jpg"
  }
];

//  All products API
app.get("/api/products", (req, res) => {
  res.json(products);
});

//  Single product details API
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
