//Triangle numbers
const arr = [11, 4, 9, 6, 15, 18];
function triagleNumbers(arr) {
    arr.sort((a, b) => a - b);
    let count = 0;
    for (let i = nums.length - 1; i >= 2; i--) {
        let left = 0;
        let right = i - 1;
        while (left < right) {
            if (nums[left] + nums[right] > nums[i]) {
                count += right - left;
                right--;
            } else {
                left++
            }
        }
    }
}