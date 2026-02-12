// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello")); // "olleh"

// Check if a String is a Palindrome
function isPalindrome(str) {
  str = str.toLowerCase();
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false

// Remove Duplicates from a String
function removeDuplicates(str) {
  return [...new Set(str)].join('');
}

console.log(removeDuplicates("banana")); // "ban"

// keep only duplicate characters in a string
function getOnlyDuplicates(str) {
  let map = {};
  let result = "";

  for (let ch of str) {
    map[ch] = (map[ch] || 0) + 1;
  }

  for (let ch in map) {
    if (map[ch] > 1) result += ch;
  }

  return result;
}

console.log(getOnlyDuplicates("banana")); // "an"

// Find the First Non-Repeating Character
function firstNonRepeatingChar(str) {
  let freq = {};

  // Count frequency
  for (let ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  // Find first with count = 1
  for (let ch of str) {
    if (freq[ch] === 1) return ch;
  }

  return null; // or -1 if not found
}

console.log(firstNonRepeatingChar("swiss")); // "w"
console.log(firstNonRepeatingChar("aabb"));  // null

// Count the Occurrences of Each Character
function countChars(str) {
  let freq = {};

  for (let ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  return freq;
}

console.log(countChars("banana")); // { b: 1, a: 3, n: 2 }

// Reverse Words in a Sentence
function reverseWords(sentence) {
  return sentence.split(' ').reverse().join(' ');
}

console.log(reverseWords("I love JavaScript")); // "JavaScript love I"

// Check if Two Strings are Anagrams
const areAnagram = (a, b) =>
  [...a.toLowerCase()].sort().join('') ===
  [...b.toLowerCase()].sort().join('');
console.log(areAnagram("listen", "silent")); // true
console.log(areAnagram("hello", "world"));   // false

function areAnagrams(str1, str2) {
  const clean = str =>
    str.toLowerCase().replace(/[^a-z0-9]/g, '');

  const s1 = clean(str1).split('').sort().join('');
  const s2 = clean(str2).split('').sort().join('');

  return s1 === s2;
}

console.log(areAnagrams("listen", "silent")); // true
console.log(areAnagrams("hello", "world"));   // false

// Find the Longest Substring Without Repeating Characters
function longestUniqueSubstring(s) {
  let map = {};   // stores last index of each character
  let start = 0;
  let maxLen = 0;
  let longest = "";

  for (let end = 0; end < s.length; end++) {
    let ch = s[end];

    if (map[ch] >= start) {
      start = map[ch] + 1;
    }

    map[ch] = end;

    if (end - start + 1 > maxLen) {
      maxLen = end - start + 1;
      longest = s.slice(start, end + 1);
    }
  }

  return { length: maxLen, substring: longest };
}

console.log(longestUniqueSubstring("abcabcbb")); // { length: 3, substring: "abc" }
console.log(longestUniqueSubstring("bbbbb")); // { length: 1, substring: "b" }
console.log(longestUniqueSubstring("pwwkew")); // { length: 3, substring: "wke" }

// Convert a String to an Integer (atoi Implementation)
function myAtoi(str) {
  let i = 0;
  let sign = 1;
  let num = 0;
  const INT_MAX = 2 ** 31 - 1;
  const INT_MIN = -(2 ** 31);

  // 1. Skip leading spaces
  while (i < str.length && str[i] === ' ') i++;

  // 2. Check sign
  if (str[i] === '+' || str[i] === '-') {
    sign = str[i] === '-' ? -1 : 1;
    i++;
  }

  // 3. Convert digits
  while (i < str.length && str[i] >= '0' && str[i] <= '9') {
    num = num * 10 + (str[i] - '0');

    // 4. Clamp if overflow
    if (sign * num >= INT_MAX) return INT_MAX;
    if (sign * num <= INT_MIN) return INT_MIN;

    i++;
  }

  return sign * num;
}
console.log(myAtoi("42"));           // 42
console.log(myAtoi("   -42"));       // -42
console.log(myAtoi("4193 with words")); // 4193
console.log(myAtoi("words 987"));    // 0
console.log(myAtoi("-91283472332")); // -2147483648

// Compress a String (Run-Length Encoding)
function compressString(str) {
  if (str.length === 0) return "";

  let result = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result += str[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compressString("aaabbc")); // "a3b2c1"
console.log(compressString("abcd"));   // "a1b1c1d1"

// - Find the Most Frequent Character
function mostFrequentChar(str) {
  let freq = {};
  let maxChar = '';
  let maxCount = 0;

  for (let ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;

    if (freq[ch] > maxCount) {
      maxCount = freq[ch];
      maxChar = ch;
    }
  }

  return { character: maxChar, count: maxCount };
}

console.log(mostFrequentChar("javascript")); // { character: 'a', count: 2 }

// - Find All Substrings of a Given String
function allSubstrings(str) {
  let result = [];

  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j <= str.length; j++) {
      result.push(str.slice(i, j));
    }
  }

  return result;
}
console.log(allSubstrings("abc")); // ["a", "ab", "abc", "b", "bc", "c"]

// Check if a String is a Rotation of Another String
function isRotation(s1, s2) {
  if (s1.length !== s2.length) return false;
  return (s1 + s1).includes(s2);
}

console.log(isRotation("abcd", "cdab")); // true
console.log(isRotation("abcd", "acbd")); // false

// Remove All White Spaces from a String
function removeSpaces(str) {
  return str.replace(/\s+/g, '');
}

console.log(removeSpaces("  Hello   World  ")); // "HelloWorld"

function trimSpaces(str) {
  return str.trim();
}

function removeSpaces(str) {
  return str.split(' ').join('');
}

console.log(removeSpaces("Hello World")); // "HelloWorld"

// Check if a String is a Valid Shuffle of Two Strings
function isValidShuffle(s1, s2, result) {
  if (s1.length + s2.length !== result.length) return false;

  let freq = {};

  for (let ch of s1 + s2) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  for (let ch of result) {
    if (!freq[ch]) return false;
    freq[ch]--;
  }

  return true;
}

console.log(isValidShuffle("abc", "def", "dabecf")); // true
console.log(isValidShuffle("ab", "cd", "acbd"));     // true
console.log(isValidShuffle("ab", "cd", "acbe"));     // false

// Convert a String to Title Case
function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(toTitleCase("hello world")); // "Hello World"

// Find the Longest Common Prefix
function longestCommonPrefix(strs) {
  if (!strs.length) return "";

  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }

  return prefix;
}

console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"]));    // ""

// Convert a String to a Character Array
let str1 = "hello";
let arr1 = str1.split("");

console.log(arr1); // ["h", "e", "l", "l", "o"]

let str = "world";
let arr = [...str];

console.log(arr); // ["w", "o", "r", "l", "d"]

// Replace Spaces with %20 (URL Encoding)
function replaceSpaces(str) {
  return str.replace(/ /g, "%20");
}

console.log(replaceSpaces("Mr John Smith")); // "Mr%20John%20Smith"

// Convert a Sentence into an Acronym
function toAcronym(sentence) {
  return sentence
    .trim()
    .split(/\s+/)
    .map(word => word[0].toUpperCase())
    .join('');
}

console.log(toAcronym("As Soon As Possible")); // "ASAP"

// Check if a String Contains Only Digits
function isOnlyDigits(str) {
  return /^\d+$/.test(str);
}

console.log(isOnlyDigits("12345")); // true
console.log(isOnlyDigits("12a45")); // false
console.log(isOnlyDigits(""));      // false

// Find the Number of Words in a String
function countWords(str) {
  if (!str.trim()) return 0;
  return str.trim().split(/\s+/).length;
}

console.log(countWords("Hello world"));          // 2
console.log(countWords("  Hello   world  "));    // 2

// Remove a Given Character from a String
function removeChar(str, ch) {
  return str.replace(new RegExp(ch, "g"), "");
}

console.log(removeChar("banana", "a")); // "bnn"
console.log(removeChar("hello world", "o")); // "hell wrld"

// Find the Shortest Word in a String
function shortestWord(str) {
  let words = str.trim().split(/\s+/);
  let shortest = words[0];

  for (let w of words) {
    if (w.length < shortest.length) {
      shortest = w;
    }
  }

  return shortest;
}

console.log(shortestWord("The quick brown fox")); // "The"

// Find the Longest Palindromic Substring
function longestPalindrome(s) {
  let max = "";

  function isPal(str) {
    return str === str.split('').reverse().join('');
  }

  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) {
      let sub = s.slice(i, j);
      if (isPal(sub) && sub.length > max.length) {
        max = sub;
      }
    }
  }
  return max;
}
console.log(longestPalindrome("babad")); // "aba" or "bab"
console.log(longestPalindrome("cbbd"));  // "bb"

// vowels in a string
function countVowels(str) {
  const vowels = 'aeiouAEIOU';
  let count = 0;
    for (let ch of str) {
        if (vowels.includes(ch)) {
            count++;
        }
    }
    return count;
}
console.log(countVowels("hello world")); // 3
console.log(countVowels("AEIOU")); // 5