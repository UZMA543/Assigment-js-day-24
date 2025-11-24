const profile = {
  user: {
    details: {
      email: "test@mail.com"
    }
  }
};

console.log(profile?.user?.details?.email);   // "test@mail.com"
console.log(profile?.user?.details?.phone);   // undefined (no error)


const student = {
  info: {
    name: "Ali"
  }
};

console.log(student?.info?.address?.city);  
// Without optional chaining → Runtime error
// With optional chaining → undefined (safe)
