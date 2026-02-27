import {Product} from "./models/product";
import {Calculator} from "./models/calculator";

let product = new Product(
    'Apple',
    899,
    3
);
const isInStock = product.isInStock();
console.log(isInStock);

const calculator = new Calculator();
const addResult = calculator.add(1, 2);
console.log(addResult);

const IsGreater = calculator.isGreater(1, 2);
console.log(IsGreater);