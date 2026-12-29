console.log("program started");
process.nextTick(() => {
  console.log("nextTick callback executed");
});
setTimeout(() => {
  console.log("setTimeout callback executed");
}, 0);
setImmediate(() => {
  console.log("setImmediate callback executed");
});
console.log("program ended");