//Write a function that accepts 2 numbers and returns -1 if the first one is smaller than the second, 1 if it is vice versa, and 0 if they are equal.

function compareNumbers(a, b) {
    if (a < b) returm - 1;
    if (a > b) return 1;
    return 0;
}

//Write a function that counts the factorial of a given number.

function factorial(n) {
    if (n < 0) return undefined;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(8))

//Write a function that accepts three separate digits and makes them a number. For example, 1, 4, and 9 will become 149.

function makeNumber(a, b, c) {
    return a * 100 + b * 10 + c * 1;
}

console.log(makeNumber(2, 7, 4))

//Write a function that accepts the width and length of a rectangle and calculates its area. If there is only one parameter given, it counts as a square. 

function area(width, length = width) {
    return width * length;

}

console.log(area(6, 12))

//Write a function that checks if the given number is perfect. A perfect number is a number equal to the sum of all its divisors. For example, the smallest perfect number is 6, which is the sum of 1, 2, and 3.

function isPerfectNumber(n) {
    if (n <= 1) return false;
    let sum = 0;;
    for (let i = 1; i <= n / 2; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }
    return sum === n;
}

console.log(isPerfectNumber(12))

//Write a function that accepts time (hours, minutes, seconds) and returns a string in the format hh:mm:ss. If the seconds are not given, they should be displayed as 00.

function formatTime(hours, minutes, seconds = 0) {
    return String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');
}

console.log(formatTime(6, 4))
console.log(formatTime(4, 2, 5))

//Write a function that accepts hours, minutes, and seconds and returns that time only in seconds. For example, 1 hour 25 minutes 43 seconds returns 5145 seconds.

function toSeconds(hours, minutes, seconds) {
    return hours * 3600 + minutes * 60 + seconds;
}

console.log(toSeconds(2, 12, 4))

//Write a function that accepts the number of seconds, translates it into hours, minutes, and seconds, and returns as a hh:mm:ss string.

function secondstoTime(seconds) {
    var hours = Math.floor(seconds / 3600);
    var hours = Math.floor((seconds % 3600) / 60);
    var hours = seconds % 60;

    return String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');
}

console.log(secondstoTime(6435))

//Write a function that counts the difference between the dates. The function accepts 6 parameters that describe 2 dates, and returns them as hh:mm:ss. While solving this problem use the functions from the two previous ones: at first, make the dates in seconds, count the difference in seconds, and translate it back into hh:mm:ss.

function toSeconds(hours, minutes, seconds) {
    return hours * 3600 + minutes * 60 + seconds;
}

function secondstoTime(seconds) {
    var hours = Math.floor(seconds / 3600);
    var hours = Math.floor((seconds % 3600) / 60);
    var hours = seconds % 60;

    return String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');
}

function dataDifference(h1, m1, s1, h2, m2, s2) {
    var sec1 = seconds(h1, m1, s1);
    var sec2 = seconds(h2, m2, s2);

    var diff = Math.abs(sec2 - sec1);

    return secondstoTime(diff);

}

console.log(dataDifference(12, 7, 10, 8, 4, 5))

