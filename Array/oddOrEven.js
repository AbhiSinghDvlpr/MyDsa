// Find if the number is odd or even

let arr = [1,2,3,1,4,6,9,8,5];


const oddOrEven = (arr)=> {
    let newArr = []
    for(let i = 0; i< arr.length;i++){
        if(arr[i] % 2 == 0){
            newArr.push("EVEN");
        }else{
            newArr.push("ODD")
        }
    }
    return newArr

};
console.log(oddOrEven(arr))
