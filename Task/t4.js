function number()
{
    let s=prompt("enter yout string : ");
    return s;
}
function solution (f)
{
    let rev='';
    let d=f.length;
 
    
    for (let c=d-1;c>=0;c--)
    {
        rev = rev + f[c];
    }
    
    return rev;
    
}
function data( o,x)
{
    if (o==x)
    {
        console.log(o+" is palindrome");
        
    }
    else
    {
        console.log(o+" is not palindrome");
    }
    
    
}

    let n;
    let w;
    n=number();
 
    
    w=solution(n );
    data(n,w);
