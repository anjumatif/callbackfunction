console.log("Testing");
console.log("Testing.......................");

function runOtherFunction(myOtherFunction) {
  console.log(myOtherFunction);
  myOtherFunction();
}

runOtherFunction(function () {
  console.log("I am calling function...........");
});

/*function notifyUser() {
  console.log("notifyuser function was called!");
}

function myAwesomeFunction(notifyuserCallback) {
  console.log("Running myAwesomeFunction....doing complex tasks....");
  console.log("Complex task complete. I will notify the user");
  notifyuserCallback();
}

myAwesomeFunction(notifyUser);
*/

function myAwesomeFunction(onCompleteCallback) {
  console.log("Running myAwesomeFunction... doing complex tasks...");
  console.log("Complex task complete. I will notify the user");
  onCompleteCallback();
}

myAwesomeFunction(function () {
  console.log("notifyUser function was called!");
});

/*function myAwesomeFunction(onSuccessCallback, onFailureCallback) {
  console.log("Running myAwesomeFunction... doing complex tasks...");
  console.log("Complex task complete. I will notify the user");

  const success = Math.random() > 0.5;
  if (success) {
    onSuccessCallback({
      message: "This is the message of success",
    });
  } else {
    onFailureCallback();
  }
}

function onAwesomeSuccess(data) {
  console.log("It was successful: ", data.message);
}

function onAwesomeFailure() {
  console.log("It failed :(");
}

myAwesomeFunction(onAwesomeSuccess, onAwesomeFailure);
*/

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mult(a, b) {
  return a * b;
}

function div(a, b) {
  return a / b;
}

function myCalculatorfunction(a, b, operationCallback) {
  console.log("Doing a calculation using the numbers:", a, b);
  console.log(
    "We might have code that saves the result to a log or a database"
  );

  return operationCallback(a, b);
}

const result = myCalculatorfunction(7, 4, add);
console.log(result);

const result1 = myCalculatorfunction(6, 9, mult);
console.log(result1);

const finalResult = myCalculatorfunction(result, result1, add);
console.log(finalResult);
