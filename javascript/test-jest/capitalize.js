function capitalize(str) {
  const first = str.charAt(0).toUpperCase();
  const rest = str.slice(1);
  return first + rest;
}

export default capitalize;