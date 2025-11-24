const people =[
    {
        name: "Alice",
        address: {
            city:"New York",
            street:{name: "brodway", number: 123}
        }
    },
    {name: "Bob",
        address:{
            city:"Los Angeles",
            street: {name: "sunset Boulevard",number: 456 }
        }

    }
];
const result = people.map(({ name, address: { city, street: { name: streetName } } }) => {
  return { name, city, streetName };
});

console.log(result);
