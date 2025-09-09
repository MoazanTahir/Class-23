function input() {
   let a=parseInt(prompt("Enter The Number 1 : "));

   let b=parseInt(prompt("Enter The Number 1 : "));
   if(a>b){
      return a;
   }
   else{
      return b;
   }
}
console.log("The Greater Number Is : " +input());

