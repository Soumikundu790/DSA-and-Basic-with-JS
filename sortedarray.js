let arr=[1,6,2,3,4,5];
function isSorted(arr){
    for(let i=1;i<arr.length;i++){
        if(arr[i]<arr[i-1]){
            return false;
        }
    }
    return true;
}
console.log(isSorted(arr));