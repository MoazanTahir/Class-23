function power(e,f) {
   let s=1;
   for (let i = 0; i < f; i++) {
      s=s*e;
   }
   return s;
}
let a,b;
a=parseInt(prompt("Enter The Number : "));
b=parseInt(prompt("Enter The Power Of Number : "));
console.log(a + " Power " +b +" = " +power(a,b));

