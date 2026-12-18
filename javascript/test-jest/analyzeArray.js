// analyzeArray function

function analyzeArray(arr) {
  const total = arr.reduce((sum, num) => sum + num, 0);
  return {
    average: total / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
}
export default analyzeArray;
