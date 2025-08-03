
//1. Zig-Zag Sort (Easy to Moderate)
function zigZagSort(arr) {
  let flag = true; 

  for (let i = 0; i < arr.length - 1; i++) {
    if (flag) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
      }
    } else {
      if (arr[i] < arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
      }
    }
    flag = !flag;
  }
  return arr;
}


console.log(zigZagSort([4, 3, 7, 8, 6, 2, 1])); 


//5. Rotate Array by K (Easy to Moderate)

function rotateArray(arr, k) {
  let n = arr.length;
  k = k % n; 

  reverse(arr, 0, n - 1);
  reverse(arr, 0, k - 1);
  reverse(arr, k, n - 1);

  return arr;
}

function reverse(arr, start, end) {
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++;
    end--;
  }
}
console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3)); 


//6. Group Anagrams


function groupAnagrams(words) {
  const map = new Map();

  for (let word of words) {
    const sorted = word.split('').sort().join('');
    if (!map.has(sorted)) {
      map.set(sorted, []);
    }
    map.get(sorted).push(word);
  }

  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));


