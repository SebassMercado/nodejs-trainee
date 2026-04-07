function testScope() {
  if (true) {
    var x = 10;
    let y = 20;
  }
  console.log(x); // Resultado: 10
  console.log(y); // Resultado: ReferenceError: y is not defined
}
testScope();