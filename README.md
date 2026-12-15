# JavaScript Array Methods: map, filter, reduce and More 🗃️

![JavaScript Array Methods: map, filter, reduce and More](cover.png)

> Array methods with real product data: map, filter, find, sort, reduce, groupBy, plus destructuring and spread for objects.

📖 Read on the blog: [blog.zimin.dev/javascript-array-methods-map-filter-reduce](https://blog.zimin.dev/javascript-array-methods-map-filter-reduce/)

▶️ Live demo: [zimindev.github.io/blog-js-arrays-objects](https://zimindev.github.io/blog-js-arrays-objects/)

Hi, friends! Products, users, comments: on a site almost everything is a list. With array methods you can do in one line what used to take a whole loop.

```javascript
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
```

## Change each one: map

```javascript
const names = products.map((product) => product.name);
// ['Coffee', 'Cake', 'Tea']
```

`map` always returns a new array of the same length. If you do not need a new array, take `for...of` or `forEach`.

## Select: filter and find

```javascript
products.filter((p) => p.type === 'drink'); // all suitable ones: an array
products.find((p) => p.name === 'Tea');     // the first one, or undefined
products.findIndex((p) => p.name === 'Tea'); // its number, or -1
```

## Check: some, every, includes

```javascript
products.some((p) => p.price > 10);   // true: at least one
products.every((p) => p.price > 10);  // false: not all
['css', 'js'].includes('js');         // true
```

## Sort

```javascript
[10, 9, 1].sort();                    // [1, 10, 9]: compares as strings!
[10, 9, 1].sort((a, b) => a - b);     // [1, 9, 10]

// by text, taking the language into account
products.toSorted((a, b) => a.name.localeCompare(b.name, 'en'));
```

`sort()` changes the array itself. `toSorted()` returns a new one. In the same way there are `toReversed()` and `with(index, value)`.

## Collect into one: reduce

```javascript
const total = products.reduce((sum, p) => sum + p.price, 0);
```

The second argument, `0`, is the initial value. Without it an empty array will give an error. If a `reduce` takes more than two lines, an ordinary loop is usually clearer.

## Add and remove

```javascript
list.push('last');        // to the end
list.pop();               // from the end
list.unshift('first');    // to the beginning
list.shift();             // from the beginning
list.splice(2, 1);        // one element from position 2
list.at(-1);              // the last element

const bigger = [...list, 'new'];             // a new array
const smaller = list.filter((x) => x !== 'new');
const unique = [...new Set(list)];           // without duplicates
```

## Objects

```javascript
const user = { name: 'Olena', city: 'Lviv', age: 30 };

const { name, city, role = 'guest' } = user;  // take the fields out
const older = { ...user, age: 31 };           // a copy with a change
const { age, ...rest } = user;                // everything except age

Object.keys(user);     // ['name', 'city', 'age']
Object.values(user);   // ['Olena', 'Lviv', 30]
Object.entries(user);  // pairs [key, value]
'city' in user;        // true
```

## Object, Map or Set?

- An object: the fields are known in advance, such as a user.
- `Map`: many keys that are added and removed, or keys that are not strings.
- `Set`: a list of unique values with a fast check `set.has(x)`.

`Object.groupBy` and `toSorted` have been in all major browsers since 2023-2024. If you support older ones, check them on [caniuse.com](https://caniuse.com/).

Read more: [Array on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.js](examples/01-intro.js)
- [02-change-each-one-map.js](examples/02-change-each-one-map.js)
- [03-select-filter-and-find.js](examples/03-select-filter-and-find.js)
- [04-check-some-every-includes.js](examples/04-check-some-every-includes.js)
- [05-sort.js](examples/05-sort.js)
- [06-collect-into-one-reduce.js](examples/06-collect-into-one-reduce.js)
- [07-add-and-remove.js](examples/07-add-and-remove.js)
- [08-objects.js](examples/08-objects.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
