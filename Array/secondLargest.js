// Find the second largest element in an array

let arr = [1,2,3,1,4,6,9,8,5, 11, 13];


const secondLargest = (arr)=> {
    let largest = 0, second = 0;
    
    for(let i = 0;i<arr.length;i++){
        if(arr[i] > largest ){
            second = largest;
            largest = arr[i];
        }
        else if(arr[i] > second && arr[i] != largest){
            second = arr[i]
        }
    }
    return second;
};
console.log(secondLargest(arr))
