// Install the node-fetch library       - npm install node-fetch@2
// Install the readline-sync library    - npm install readline-sync

const readline = require("readline-sync");
const fetch    = require("node-fetch");

const API_URL = "http://localhost:8081";


// -----------------------------------------------------------------
// Fetch function for Retail Data
// -----------------------------------------------------------------
async function getRetailData5() {
    try {
        const response = await fetch(`${API_URL}/retailData5`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("\n[!] Connection Error: Could not fetch retail data.");
        console.log("    Please ensure your server is running and try again.\n");
        return [];
    }
}

// -----------------------------------------------------------------
// Fetch function for Payment Method
// -----------------------------------------------------------------
async function getPaymentMethod() {
    try {
        const response = await fetch(`${API_URL}/paymentMethod`);
        const paymentData = await response.json();
        const paymentMap = new Map(paymentData);
        return paymentMap;
    } catch (error) {
        console.error("\n[!] Connection Error: Could not fetch payment methods.");
        console.log("    Please ensure your server is running and try again.\n");
        return new Map();
    }
}

// -----------------------------------------------------------------
// Fetch function for Product Category
// -----------------------------------------------------------------
async function getProductCategory() {
    try {
        const response = await fetch(`${API_URL}/productCategory`);
        const categoryData = await response.json();
        const categoryMap = new Map(categoryData);
        return categoryMap;
    } catch (error) {
        console.error("\n[!] Connection Error: Could not fetch product categories.");
        console.log("    Please ensure your server is running and try again.\n");
        return new Map();
    }
}

// -----------------------------------------------------------------
// Fetch function for Retail Data By Payment Method
// -----------------------------------------------------------------
async function getRetailDataByPaymentMethod(key) {
    try {
        const response = await fetch(`${API_URL}/byPaymentMethod/${key}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`\n[!] Connection Error: Could not fetch data for '${key}'.`);
        console.log("    Please check your connection to the server.\n");
        return [];
    }
}

// -----------------------------------------------------------------
// Fetch function for Retail Data By Product Category
// -----------------------------------------------------------------
async function getRetailDataByProductCategory(key) {
    try {
        const response = await fetch(`${API_URL}/byProductCategory/${key}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`\n[!] Connection Error: Could not fetch category data for '${key}'.`);
        console.log("    Please check your connection to the server.\n");
        return [];
    }
}

// -----------------------------------------------------------------
// Core Analytics Functions
// -----------------------------------------------------------------

// Feature 1: Retrieve and format initial dataset samples
async function displayFirst5Records() {
    console.log("\nRetail Transaction Data (First 5 records sorted by Customer ID)");
    const data = await getRetailData5();
    
    // Sort by Customer ID (ascending)
    const sortedData = data.sort((a, b) => parseInt(a.customerID) - parseInt(b.customerID));

    console.log("--------------------------------------------------------------");
    console.log("Customer ID | Price ($) | Payment Method | Total Amount ($)");
    console.log("--------------------------------------------------------------");
    sortedData.forEach(record => {
        console.log(`${record.customerID.padEnd(11)} | ${record.price.toFixed(2).padEnd(9)} | ${record.paymentMethod.padEnd(14)} | ${record.totalAmount.toFixed(2)}`);
    });
    console.log("--------------------------------------------------------------");
}

// Feature 2: Aggregate statistical averages across product categories
async function displayAverageByCategory() {
    console.log("\nAverage Total Amount by Product Category (Sorted by Average Amount)");
    
    // Get all unique product categories as a Map
    const categoryMap = await getProductCategory();
    const results = [];

    // Calculate averages for all categories first
    for (const [name, key] of categoryMap) {
        const data = await getRetailDataByProductCategory(key);
        
        let average = 0;
        if (data.length > 0) {
            const sum = data.reduce((acc, record) => acc + record.totalAmount, 0);
            average = sum / data.length;
        }
        
        results.push({ name, average });
    }

    // Sort results by average total amount (Descending order: highest to lowest)
    results.sort((a, b) => b.average - a.average);
    
    // Display the results
    results.forEach(item => {
        console.log(`${item.name.padEnd(12)} Average Amount: $ ${item.average.toFixed(2)}`);
    });
}

// Feature 3: Data normalization and sorted categorical listing
async function displaySortedPaymentMethods() {
    console.log("\nAvailable payment methods (Sorted Ascending)");
    const paymentMap = await getPaymentMethod();
    
    // Convert Map to array and sort by Name (key)
    const sortedMethods = Array.from(paymentMap).sort((a, b) => a[0].localeCompare(b[0]));
    
    sortedMethods.forEach(([name, key]) => {
        console.log(`- ${name}`);
    });
}

// Feature 4: High-granularity data interrogation by segment
async function queryByPaymentMethod() {
    console.log("\nQuery by Payment Method");
    const paymentMap = await getPaymentMethod();
    const paymentMethods = Array.from(paymentMap);
    
    console.log("Available payment methods:");
    paymentMethods.forEach(([name, key], index) => {
        console.log(`${index + 1}. ${name}`);
    });

    let choice = readline.question("Select a payment method (1-" + paymentMethods.length + "): ");
    let index = parseInt(choice) - 1;

    if (index >= 0 && index < paymentMethods.length) {
        const [name, key] = paymentMethods[index];
        const data = await getRetailDataByPaymentMethod(key);

        // Sort by totalAmount (descending)
        const sortedData = data.sort((a, b) => b.totalAmount - a.totalAmount);
        
        // Take top 5
        const top5 = sortedData.slice(0, 5);

        console.log(`\nTop 5 records for ${name}:`);
        console.log("---------------------------------------------------------------");
        console.log("Customer ID | Price ($) | Payment Method | Total Amount ($)");
        console.log("---------------------------------------------------------------");
        top5.forEach(record => {
            console.log(`${record.customerID.padEnd(11)} | ${record.price.toFixed(2).padEnd(9)} | ${record.paymentMethod.padEnd(14)} | ${record.totalAmount.toFixed(2)}`);
        });
        console.log("---------------------------------------------------------------");
    } else {
        console.log("Invalid selection.");
    }
}

// Feature 5: Peak performance identification
async function displayHighestAmountCategory() {
    console.log("\nProduct Category with Highest Total Amount");
    
    const categoryMap = await getProductCategory();
    let highestCategory = "";
    let highestTotalAmount = 0;

    for (const [name, key] of categoryMap) {
        const data = await getRetailDataByProductCategory(key);
        
        // Find the record with the highest totalAmount in the selected category
        for (const record of data) {
            if (record.totalAmount > highestTotalAmount) {
                highestTotalAmount = record.totalAmount;
                highestCategory = name;
            }
        }
    }

    if (highestCategory) {
        console.log(`${highestCategory} : $ ${highestTotalAmount.toFixed(2)}`);
    } else {
        console.log("No data found.");
    }
}

// -----------------------------------------------------------------
// Main function
// -----------------------------------------------------------------
async function myApp() {
    let exit = false;
    while (!exit) {
        console.clear();
        console.log("\n========================================");
        console.log("   Retail Transaction Data System");
        console.log("========================================");
        console.log("\n1. Display first 5 records");
        console.log("2. Display average total amount by product category");
        console.log("3. Display payment methods");
        console.log("4. Query and view transactions by payment method");
        console.log("5. Display product category with highest total amount");
        console.log("6. Exit");
        
        let choice = readline.question("Select an option (1-6): ");
        
        switch (choice) {
            case '1':
                await displayFirst5Records();
                break;
            case '2':
                await displayAverageByCategory();
                break;
            case '3':
                await displaySortedPaymentMethods();
                break;
            case '4':
                await queryByPaymentMethod();
                break;
            case '5':
                await displayHighestAmountCategory();
                break;
            case '6':
                console.log("Exiting application...");
                exit = true;
                break;
            default:
                console.log("Invalid option, please try again.");
        }

        if (!exit) {
            readline.question("\nPress Enter to return to the menu...");
        }
    }
}

// -----------------------------------------------------------------
// Start the application
// -----------------------------------------------------------------
console.clear();
myApp();