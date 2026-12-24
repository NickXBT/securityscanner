// Upload in CODE FILES tab — triggers R6 (eval) & R7 (innerHTML) (1 Critical, 1 High)
export function unsafeRunner(userInput, el) {
  const result = eval(userInput);
  el.innerHTML = result;
  return result;
}
