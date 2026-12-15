<<<<<<< HEAD
let arr=[1,2,3,4,5,6];
console.log("Even Numbers:");
for (let i=0; i<arr.length; i++){
    if(arr[i]%2===0){
        console.log(arr[i]);
    }
}

console.log("Odd Numbers:");
for (let i=0; i<arr.length; i++){
    if(arr[i]%2 !==0){
        console.log(arr[i]);
    }
}


=======
let arr=[1,2,3,4,5,6];
function evenOddArray(arr){
    console.log("Even Numbers:");
    for(let i=0; i<arr.length;i++){
        if(arr[i] % 2 === 0){
            console.log(arr[i]);
        }
    }
    console.log("Odd Numbers:");
    for (let i=0; i< arr.length;i++)
    {
        if (arr[i]%2 !== 0){
            console.log(arr[i]);
        }
    }

}
evenOddArray(arr);
>>>>>>> 9645e1a (function added)
