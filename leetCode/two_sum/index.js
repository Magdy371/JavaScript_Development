const arr = [13, 10, 3, 4, 6, 8];
const target = 13;

function twoSum(arr, target) {
    //First sort the array
    arr.sort((a, b) => a - b);
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        const sum = arr[left] + arr[right];
        if (sum === target) {
            return [left, right];
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    return [];
}

console.log(twoSum(arr, target));


function maxArea(heights) {
    let left = 0, right = heights.length - 1;
    let currentMax = 0;

    while (left < right) {
        let width = right - left;
        let height = Math.min(heights[left], heights[right]);
        let currentArea = width * height;

        currentMax = Math.max(currentMax, currentArea);

        if (heights[left] < heights[right]) {
            left++;
        } else {
            right--;
        }
    }

    return currentMax;
}


const arr2 = [3, 4, 1, 2, 2, 4, 1, 3, 2];
console.log(maxArea(arr2));