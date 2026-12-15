<<<<<<< HEAD
let arr=[10,25,5,40,15]
let smallest= arr[0];

for ( let i=1; i< arr.length; i++){
    if(arr[i]<smallest){
        smallest=arr[i];
    }
}
console.log(smallest);
=======
let arr=[10,25,5,40,15]
function smallestElement(arr){
    let smallest = arr[0];

    for (let i=1; i<arr.length; i++){
        if( arr[i]<smallest)
        {
            smallest = arr[i];
        }
    }

    return smallest;
}

console.log(smallestElement(arr));
>>>>>>> 9645e1a (function added)
