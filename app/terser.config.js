export const terserOptions = {
  compress: {
    dead_code: true,
    unused: true,
    passes: 2
  },
  mangle: false,
  format: {
    beautify: true,
    comments: false
  }
};
