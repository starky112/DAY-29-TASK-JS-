console.log("Start");

// Synchronous task
function syncTask() {
  console.log("Synchronous Task");
}

// Asynchronous task
function asyncTask() {
  setTimeout(() => {
    console.log("Asynchronous Task");
  }, 2000);
}

syncTask();
asyncTask();

console.log("End");