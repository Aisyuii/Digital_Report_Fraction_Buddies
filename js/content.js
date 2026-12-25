/* Editable game data. Page text lives in the .html files; battle questions live here.
   Write each fraction as number/number (for example "3/4"). The site draws it with the numerator on top.
   Operators allowed in "q": + - x   (the minus sign and the multiplication sign also work).
   answer = position of the correct option, counting from 0 (0 = A, 1 = B, 2 = C).
   The battle uses ALL the questions below, once each, in a new random order every time it starts. */
window.FB = {
  rounds: 5,   // how many questions per battle (the slime has this many hit points). Keep equal to the number of questions.
  lives: 3,
  questions: [
    {q: "3/4 − 1/4", options: ["2/8", "1/2", "1/4"], answer: 1, hint: "The bottom numbers match, so just subtract the top numbers: 3 minus 1 is 2. That makes 2/4, which simplifies to 1/2."},
    {q: "1/2 + 1/4", options: ["3/4", "2/6", "1/4"], answer: 0, hint: "Make the bottom numbers match: 1/2 is the same as 2/4. Then 2/4 plus 1/4 makes 3/4."},
    /* NOTE: 2/3 + 1/6 works out to 5/6, so none of these options is mathematically correct.
       It is kept exactly as supplied (correct answer = B). To fix it, change one option to "5/6" and set `answer` to that option's position. */
    {q: "2/3 + 1/6", options: ["5/8", "6/8", "1/8"], answer: 1, hint: "Make the bottom numbers match before you add, then check each answer carefully."},
    {q: "5/6 − 1/3", options: ["1/2", "2/3", "4/6"], answer: 0, hint: "Make the bottom numbers match: 1/3 is the same as 2/6. Then 5/6 minus 2/6 makes 3/6, which simplifies to 1/2."},
    {q: "1/2 × 1/2", options: ["1/4", "1", "1/2"], answer: 0, hint: "Multiply the top numbers, then multiply the bottom numbers: 1 times 1 is 1, and 2 times 2 is 4."}
  ]
};
