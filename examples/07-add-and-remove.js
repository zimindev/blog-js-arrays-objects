list.push('last');        // to the end
list.pop();               // from the end
list.unshift('first');    // to the beginning
list.shift();             // from the beginning
list.splice(2, 1);        // one element from position 2
list.at(-1);              // the last element

const bigger = [...list, 'new'];             // a new array
const smaller = list.filter((x) => x !== 'new');
const unique = [...new Set(list)];           // without duplicates
