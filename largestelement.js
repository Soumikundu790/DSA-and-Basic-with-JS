<<<<<<< HEAD
let arr=[10,25,5,40,15]
let largest= arr[0];

for ( let i=1; i< arr.length; i++){
    if(arr[i]>largest){
        largest=arr[i];
    }
}
console.log(largest);
=======
let arr=[10,25,5,40,15]
function largestElement(arr){
    let largest = arr[0];

    for (let i=1; i<arr.length; i++){
        if( arr[i]>largest)
        {
            largest = arr[i];
        }
    }

    return largest;
}

console.log(largestElement(arr));
>>>>>>> 9645e1a (function added)
