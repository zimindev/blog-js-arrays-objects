const user = { name: 'Olena', city: 'Lviv', age: 30 };

const { name, city, role = 'guest' } = user;  // take the fields out
const older = { ...user, age: 31 };           // a copy with a change
const { age, ...rest } = user;                // everything except age

Object.keys(user);     // ['name', 'city', 'age']
Object.values(user);   // ['Olena', 'Lviv', 30]
Object.entries(user);  // pairs [key, value]
'city' in user;        // true
