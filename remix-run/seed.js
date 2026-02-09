const db = require('./db');
const bcrypt = require('bcryptjs');

const products = [
    { name: "Heavy Duty Impact Wrench", price: 199.99, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Impact+Wrench" },
    { name: "Pro-Grade Circular Saw", price: 149.50, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Circular+Saw" },
    { name: "Titanium Drill Bit Set", price: 45.00, category: "Accessories", image: "https://placehold.co/300x300/333/orange?text=Drill+Bits" },
    { name: "Industrial Hammer Drill", price: 129.99, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Hammer+Drill" },
    { name: "Mechanic Tool Set (200pc)", price: 299.99, category: "Hand Tools", image: "https://placehold.co/300x300/333/orange?text=Tool+Set" },
    { name: "Hydraulic Floor Jack", price: 180.00, category: "Shop Equipment", image: "https://placehold.co/300x300/333/orange?text=Floor+Jack" },
    { name: "Digital Torque Wrench", price: 210.00, category: "Hand Tools", image: "https://placehold.co/300x300/333/orange?text=Torque+Wrench" },
    { name: "Laser Level 360", price: 89.99, category: "Measuring", image: "https://placehold.co/300x300/333/orange?text=Laser+Level" },
    { name: "Angle Grinder 4.5\"", price: 75.00, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Angle+Grinder" },
    { name: "Welding Helmet Auto-Dark", price: 65.00, category: "Safety", image: "https://placehold.co/300x300/333/orange?text=Welding+Helmet" },
    { name: "Air Compressor 6gal", price: 159.00, category: "Air Tools", image: "https://placehold.co/300x300/333/orange?text=Compressor" },
    { name: "Reciprocating Saw", price: 110.00, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Recip+Saw" },
    { name: "Tool Storage Cabinet", price: 450.00, category: "Storage", image: "https://placehold.co/300x300/333/orange?text=Cabinet" },
    { name: "Orbital Sander", price: 55.00, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Sander" },
    { name: "Work Bench Heavy Duty", price: 300.00, category: "Shop Equipment", image: "https://placehold.co/300x300/333/orange?text=Workbench" },
    { name: "Jigsaw Pro", price: 95.00, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Jigsaw" },
    { name: "Heat Gun Variable Temp", price: 40.00, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Heat+Gun" },
    { name: "Shop Vac 12gal", price: 120.00, category: "Shop Equipment", image: "https://placehold.co/300x300/333/orange?text=Shop+Vac" },
    { name: "Framing Nailer", price: 220.00, category: "Air Tools", image: "https://placehold.co/300x300/333/orange?text=Nailer" },
    { name: "Multi-Tool Oscillating", price: 85.00, category: "Power Tools", image: "https://placehold.co/300x300/333/orange?text=Multi-Tool" }
];

const seed = async () => {
    try {
        console.log('Seeding database...');
        
        // Seed Users
        const hashedPassword = await bcrypt.hash('password123', 10);
        for (let i = 1; i <= 5; i++) {
            await db.query(
                'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
                [`user${i}@example.com`, hashedPassword, `Test User ${i}`]
            );
        }
        console.log('Users seeded.');

        // Seed Products
        for (const p of products) {
            await db.query(
                'INSERT INTO products (name, description, price, image_url, category, stock) VALUES (?, ?, ?, ?, ?, ?)',
                [p.name, `Professional grade ${p.name} for industrial use.`, p.price, p.image, p.category, 50]
            );
        }
        console.log('Products seeded.');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seed();