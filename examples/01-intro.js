const products = [
  { name: 'Coffee', price: 12, type: 'drink' },
  { name: 'Cake', price: 7, type: 'food' },
  { name: 'Tea', price: 8, type: 'drink' },
];

const cheap = products
  .filter((p) => p.price < 10)
  .toSorted((a, b) => a.price - b.price)
  .map((p) => `${p.name}: $${p.price}`);

console.log(cheap);
console.log('total:', products.reduce((sum, p) => sum + p.price, 0));
console.log(Object.groupBy(products, (p) => p.type));
