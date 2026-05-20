function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

let input = prompt("Nhập vào chuỗi ký tự:");

if (isPalindrome(input)) {
  alert('"' + input + '" là chuỗi đối xứng');
} else {
  alert('"' + input + '" không phải chuỗi đối xứng');
}