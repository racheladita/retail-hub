const BASE_URL = 'http://localhost:8081';

/**
 * Fetch all unique payment methods
 * @returns {Promise<Array>} Array of [PaymentMethod, Slug]
 */
export async function getPaymentMethods() {
    try {
        const response = await fetch(`${BASE_URL}/paymentMethod`);
        if (!response.ok) throw new Error('Failed to fetch payment methods');
        return await response.json();
    } catch (error) {
        console.error('Error fetching payment methods:', error);
        return [];
    }
}

/**
 * Fetch all unique product categories
 * @returns {Promise<Array>} Array of [Category, Slug]
 */
export async function getProductCategories() {
    try {
        const response = await fetch(`${BASE_URL}/productCategory`);
        if (!response.ok) throw new Error('Failed to fetch product categories');
        return await response.json();
    } catch (error) {
        console.error('Error fetching product categories:', error);
        return [];
    }
}

/**
 * Fetch transactions by payment method
 * @param {string} methodSlug 
 * @returns {Promise<Array>} List of transactions
 */
export async function getTransactionsByPayment(methodSlug) {
    try {
        const response = await fetch(`${BASE_URL}/byPaymentMethod/${methodSlug}`);
        if (!response.ok) throw new Error(`Failed to fetch transactions for ${methodSlug}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching transactions:', error);
        return [];
    }
}

/**
 * Fetch transactions by product category
 * @param {string} categorySlug 
 * @returns {Promise<Array>} List of transactions
 */
export async function getTransactionsByCategory(categorySlug) {
    try {
        const response = await fetch(`${BASE_URL}/byProductCategory/${categorySlug}`);
        if (!response.ok) throw new Error(`Failed to fetch transactions for ${categorySlug}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching transactions:', error);
        return [];
    }
}

/**
 * Fetch top 5 retail data sorted by Customer ID
 * @returns {Promise<Array>} List of transactions
 */
export async function getRetailData() {
    try {
        const response = await fetch(`${BASE_URL}/retailData5`);
        if (!response.ok) throw new Error('Failed to fetch retail data');
        return await response.json();
    } catch (error) {
        console.error('Error fetching retail data:', error);
        return [];
    }
}
