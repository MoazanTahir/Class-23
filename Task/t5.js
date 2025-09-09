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
    console.log("The Reverse Of String : "+rev);
    
    
}
function data( f)
{
    let n='';
    for (let c = 0; c < f.length; c++)
    {
        if (f[c]!= ' ')
        {
            n = n + f[c];
        }
    }
    console.log(n);
    
    return n;
}

    let n='';
    let w='';
    n=number();
    n=data(n);
    solution(n );
