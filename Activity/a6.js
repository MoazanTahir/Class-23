let a,b,c,d,e;
function mul(){
   console.log("The Multiplication Of All Numbers :" + a*b*c*d*e);
   
}
function input(data) {
   let f=parseInt(prompt(data))
   return f;
}
a=input("Enter The Number 1 : ");
b=input("Enter The Number 2 : ");
c=input("Enter The Number 3 : ");
d=input("Enter The Number 4 : ");
e=input("Enter The Number 5 : ");
mul();
