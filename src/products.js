export function getAvailableProducts(products, options = {}) {

    let result = products.filter(product => product.inStock);

    if (options.minPrice !== undefined) {
        result = result.filter(product => product.price >= options.minPrice);
    }

    if (options.sortBy === "price") {
        result.sort((a, b) => a.price - b.price);
    } else if (options.sortBy === "rating") {
        result.sort((a, b) => b.rating - a.rating);
    }

    return result;
}
