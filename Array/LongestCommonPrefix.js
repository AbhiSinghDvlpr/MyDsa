/**
 * Write a function to find the longest common prefix string amongst an array of strings.

If there is no common prefix, return an empty string "".


Example 1:

Input: strs = ["flower","flow","flight"]
Output: "fl"
Example 2:

Input: strs = ["dog","racecar","car"]
Output: ""
Explanation: There is no common prefix among the input strings.
 
 */
let strs = ["flower", "flow", "flight"];

const LongestCommonPrefix = (strs) => {
  let result = "",
    first = strs[0];
  for (let i = 0; i < getMinLength(strs); i++) {
    let flag = true;
    for (let j = 1; j < strs.length; j++) {
      if (strs[j].charAt(i) !== first[i]) {
        flag = false;
        break;
      }
    }
    if (flag) {
      result += first[i];
    } else {
      break;
    }
  }
  return result;
};

const getMinLength = (strs) => {
  if (strs.length === 0) return 0;
  let minLength = strs[0].length;
  for (let i = 1; i < strs.length; i++) {
    if (strs[i].length < minLength) {
      minLength = strs[i].length;
    }
  }
  return minLength;
};

console.log(LongestCommonPrefix(strs));
