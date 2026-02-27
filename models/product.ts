export class Product {
    private name: string;
    private price: number;
    private quantity: number;
    constructor(name: string, price: number, quantity: number) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
    isInStock(): boolean {
        return this.quantity > 0;
    }
}
