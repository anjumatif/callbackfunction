console.log("Testing");
console.log("Testing.......................");

function runOtherFunction(myOtherFunction) {
  console.log(myOtherFunction);
  myOtherFunction();
}

runOtherFunction(function () {
  console.log("I am calling function...........");
});
