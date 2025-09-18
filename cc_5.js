// code starts here
let products = [

    { sku:"001", name:"Boxing gloves", price:50.00, quantity:5, category:"Sports" },
    { sku:"002", name:"Baseball bat", price:35.00, quantity:10, category:"Sports" },
    { sku:"003", name:"Electrolytes", price:80.00, quantity:3, category:"Health" },
    { sku:"004", name:"Football shoes", price:100.00, quantity:7, category:"Clothing" },
    { sku:"005", name:"Mouthguard", price:120.00, quantity:4, category:"Sports" },
]
    // step 2, discounts

    for (let product of products) 
        switch (product.category) {
            case "Sports":
                product.price *= .10; // Decrease price by 10%
                break;
            case "Health":
                product.price *= .20; // Decrease price by 20%
                break;
            case "Clothing":
                product.price *= .25; // Decrease price by 25%
                break;          

            default:
                break;  
        }
    // add discounted price to each product object
    
let customers= ["regular, student, senior, veteran"];
for (let i = 0; i < customers.length; i++) {
    let customer = customers[i];
    let total = 0;
    for (let product of products) {
        if (product.quantity > 0) {
            total += product.price 
            product.quantity--;
        }
    }
    if (customer === "student") {
        total *= 0.85; // Apply 15% discount for students
    }  
    else if (customer === "senior") {
        total *= 0.90; // Apply 10% discount for seniors
    }
    else if (customer === "veteran") {
        total *= 0.80; // Apply 20% discount for veterans
    }
    console.log(`Total for ${customer}: $${total.toFixed(2)}`);

}

// code ends here