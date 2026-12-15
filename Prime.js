let num =7;
let count=0;
function checkPrime(num){

    if ( num <=1){
     return "Not Prime";
}
    for(let i=1; i<=num; i++){
        if(num % i=== 0){
            count++;
        }
    }
    if(count === 2){
        return "Prime Number";
    }
    else{
        return "Not Prime" ;
    }
}
console.log (checkPrime(num));
