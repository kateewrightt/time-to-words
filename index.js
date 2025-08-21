// expecting time to be a string in the format like '8:15' or '12:30'
function convertTimeToWords(time) {
  // TODO: real code goes here!

  const [hStr, mStr] = time.split(':');

  const h = Number(hStr);
  const m = Number(mStr);

  const words = [
    'zero',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
    'twelve',
    'thirteen',
    'fourteen',
    'fifteen',
    'sixteen',
    'seventeen',
    'eighteen',
    'nineteen',
    'twenty',
    'twenty one',
    'twenty two',
    'twenty three',
    'twenty four',
    'twenty five',
    'twenty six',
    'twenty seven',
    'twenty eight',
    'twenty nine',
    'thirty',
    'thirty one',
    'thirty two',
    'thirty three',
    'thirty four',
    'thirty five',
    'thirty six',
    'thirty seven',
    'thirty eight',
    'thirty nine',
    'forty',
    'forty one',
    'forty two',
    'forty three',
    'forty four',
    'forty five',
    'forty six',
    'forty seven',
    'forty eight',
    'forty nine',
    'fifty',
    'fifty one',
    'fifty two',
    'fifty three',
    'fifty four',
    'fifty five',
    'fifty six',
    'fifty seven',
    'fifty eight',
    'fifty nine',
  ];

  const hourWord = (hour) => {
    const h12 = hour % 12;
    return words[h12 === 0 ? 12 : h12];
  };

  if (time === '0:00') {
    return 'midnight';
  }
  if (time === '12:00') {
    return 'midday';
  }

  if (m === 0) {
    return `${hourWord(h)} o'clock`;
  }

  if (m === 15) {
    return `quarter past ${hourWord(h)}`;
  }
  if (m === 30) {
    return `half past ${hourWord(h)}`;
  }
  if (m === 45) {
    return `quarter to ${hourWord(h + 1)}`;
  }

  if (m < 30) {
    return `${words[m]} minutes past ${hourWord(h)}`;
  }

  const to = 60 - m;
  return `${words[to]} minutes to ${hourWord(h + 1)}`;
}

console.log(convertTimeToWords('13:05'));

module.exports = { convertTimeToWords };
