import { describe, it, expect } from "vitest";
import { getAvailableProducts } from "./products";

const products = [
    { name: "Laptop", price: 30000, rating: 4.5, inStock: true },
    { name: "Phone", price: 15000, rating: 4.8, inStock: true },
    { name: "Mouse", price: 500, rating: 4.2, inStock: false },
    { name: "Keyboard", price: 2000, rating: 4.9, inStock: true }
];

describe("getAvailableProducts", () => {

    it("фильтрация товаров по наличию", () => {
        const result = getAvailableProducts(products);

        expect(result.every(product => product.inStock)).toBe(true);
        expect(result.length).toBe(3);
    });

    it("фильтрация товаров по минимальной цене", () => {
        const result = getAvailableProducts(products, { minPrice: 10000 });

        expect(result.every(product => product.price >= 10000)).toBe(true);
        expect(result.length).toBe(2);
    });

    it("сортировка товаров по цене", () => {
        const result = getAvailableProducts(products, { sortBy: "price" });

        expect(result.map(product => product.price)).toEqual([2000, 15000, 30000]);
        expect(result.length).toBe(3);
    });

    it("сортировка товаров по рейтингу", () => {
        const result = getAvailableProducts(products, { sortBy: "rating" });

        expect(result.map(product => product.rating)).toEqual([4.9, 4.8, 4.5]);
        expect(result.length).toBe(3);
    });

    it("проверка пустого массива", () => {
        const result = getAvailableProducts([]);

        expect(result).toEqual([]);
    });

});
