let e = parseInt(prompt("Enter The Number 1 : "));
let c = parseInt(prompt("Enter The Number 2 : "));
let d = prompt("Enter The Operator : ");
function ope() {
  
   let s = 1;
   
   switch (d) {
      case '+':
         console.log(e +"\t"+ d +"\t"+ c + "\t = " +"\t"+ (e+c));
         break;
      case '-':
         console.log(e +"\t"+ d +"\t"+ c + "\t = " +"\t"+ (e-c));
         break;
      case '*':
         console.log(e + d + c + " = " + e * c);
         break;
      case '/':
         console.log(e + d + c + " = " + e / c);
         break;
      case '^':
         for (let n = 1; n <= c; n++) {
            s = s * e;
         }
         console.log(e + " Power " + c + " = " + s);
         break;
      default:
         console.log("Invalid Number");

         break;
   }
}

function input1(data) {
   let a = prompt(data);
   return a;
}
ope();



