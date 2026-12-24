// Demo file — triggers R6 (eval) & R7 (innerHTML)
export function runExpression(userInput, targetEl) {
  const output = eval(userInput);
  targetEl.innerHTML = output;
  return output;
}
