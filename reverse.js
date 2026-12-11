//reverse an array
let arr=[1,2,3,4,5]
function reverse(arr){
   let n=arr.length;
   for(i=0;i<n/2;i++)
   {
        let temp=arr[i];
      arr[i]=arr[n-1-i];
      arr[n-1-i]=temp;
   }
   return arr;
}
console.log(reverse(arr));