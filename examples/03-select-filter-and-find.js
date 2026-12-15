products.filter((p) => p.type === 'drink'); // all suitable ones: an array
products.find((p) => p.name === 'Tea');     // the first one, or undefined
products.findIndex((p) => p.name === 'Tea'); // its number, or -1
