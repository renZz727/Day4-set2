function toRomanNumber(num) {
  numbers = [...num.toString()];
  let roman = "";
  if (numbers.length === 4) {
    if (numbers[1] === "0" && numbers[2] === "0" && numbers[3] === "0") {
      roman += thousands[numbers[0]];
    } else if (numbers[1] === "0" && numbers[3] === "0") {
      console.log(tens[numbers[2]]);
      roman += thousands[numbers[0]] + tens[numbers[2]];
    } else if (numbers[1] === "0" && numbers[2] === "0") {
      roman += thousands[numbers[0]] + hundreds[numbers[1]];
    } else {
      roman +=
        thousands[numbers[0]] +
        hundreds[numbers[1]] +
        tens[numbers[2]] +
        ones[numbers[3]];
    }
  } else if (numbers.length === 3) {
    if (numbers[1] === "0" && numbers[2] === "0") {
      roman += hundreds[numbers[0]];
    } else if (numbers[2] === "0") {
      roman += hundreds[numbers[0]] + tens[numbers[1]];
    } else if (numbers[1] === "0") {
      roman += hundreds[numbers[0]] + ones[numbers[2]];
    } else {
      digit = Math.floor(num / 100);
      roman += hundreds[digit] + tens[numbers[1]] + ones[numbers[2]];
    }
  } else if (numbers.length === 2) {
    digit = Math.floor(num / 10);
    if (numbers[1] === "0") {
      roman = tens[digit];
    } else {
      roman = tens[digit] + ones[numbers[1]];
    }
  } else {
    roman += ones[num];
  }
  return roman;
}

const ones = {
  1: "I",
  2: "II",
  3: "III",
  4: "IV",
  5: "V",
  6: "VI",
  7: "VII",
  8: "VIII",
  9: "IX",
};

const tens = {
  1: "X",
  2: "XX",
  3: "XXX",
  4: "XL",
  5: "LX",
  6: "LX",
  7: "LXX",
  8: "LXXX",
  9: "XC",
};

const hundreds = {
  1: "C",
  2: "CC",
  3: "CCC",
  4: "CD",
  5: "D",
  6: "DC",
  7: "DCC",
  8: "DCC",
  9: "CM",
};

const thousands = {
  1: "M",
};

console.log(toRomanNumber(5));
console.log(toRomanNumber(151));
console.log(toRomanNumber(1));
console.log(toRomanNumber(200));
console.log(toRomanNumber(576));
console.log(toRomanNumber(899));
console.log(toRomanNumber(999));
console.log(toRomanNumber(1000));
console.log(toRomanNumber(1253));
