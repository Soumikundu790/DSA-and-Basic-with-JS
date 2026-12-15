<<<<<<< HEAD
let arr=[10,25,5,40,15]
let largest= arr[0];
let secondlargest=arr[0];
for ( let i=1; i< arr.length; i++){
    if(arr[i]>largest){
        largest=arr[i];
    }
}

for (let i=0; i<arr.length;i++){
    if(arr[i]<largest){
        if(secondlargest === arr[0]||arr[i]>secondlargest){
            secondlargest = arr[i];
        }
    }
}
console.log(secondlargest);
=======
let arr=[10,25,5,40,15]
function secondlargest(arr){
    let largest= arr[0];
    let second = arr[0];

    for (let i=1; i<arr.length; i++){
        if( arr[i]>largest)
        {
            largest = arr[i];
        }
    }

    for (let i=0; i<arr.length; i++)
    {
        if (arr[i]<largest && arr[i]> second)
        {
            second = arr[i];
        }
    }
    return second;
}

console.log(secondlargest(arr));
>>>>>>> 9645e1a (function added)
