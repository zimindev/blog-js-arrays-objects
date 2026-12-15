[10, 9, 1].sort();                    // [1, 10, 9]: compares as strings!
[10, 9, 1].sort((a, b) => a - b);     // [1, 9, 10]

// by text, taking the language into account
products.toSorted((a, b) => a.name.localeCompare(b.name, 'en'));
