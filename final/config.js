// Numbers derived from roll number 043
const N = 43;

module.exports = {
  Q: (N % 5) + 3, // 6: most of one product a cart can hold
  T: N * 100, // 4300: free shipping from this subtotal
  SHIPPING: 200,
};
