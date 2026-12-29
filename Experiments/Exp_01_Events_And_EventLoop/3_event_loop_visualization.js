const fs = require("fs");

/**
 * Demonstrates Node.js Event Loop phase ordering:
 * 1. Synchronous call stack
 * 2. process.nextTick queue (highest priority microtask)
 * 3. Promise microtask queue
 * 4. Timers phase (setTimeout) vs Check phase (setImmediate)
 */
function runEventLoopVisualization() {
  return new Promise((resolve) => {
    console.log("=== Part 3: Event Loop Visualization ===");
    console.log("1. [Sync] Script start");

    setTimeout(() => {
      console.log("5. [Timers] setTimeout(..., 0) in main module");
    }, 0);

    setImmediate(() => {
      console.log("6. [Check] setImmediate() in main module");
    });

    Promise.resolve().then(() => {
      console.log("4. [Microtask] Promise.then() resolved");
    });

    process.nextTick(() => {
      console.log("3. [nextTick] process.nextTick() executed before Promises and I/O");
    });

    // Inside an I/O callback, Check phase (setImmediate) always runs before Timers (setTimeout 0)
    fs.readFile(__filename, () => {
      console.log("7. [Poll / I/O] fs.readFile callback entered");

      setTimeout(() => {
        console.log("10. [Timers inside I/O] setTimeout(..., 0) runs after setImmediate");
        resolve();
      }, 0);

      setImmediate(() => {
        console.log("9. [Check inside I/O] setImmediate() runs before setTimeout inside I/O");
      });

      process.nextTick(() => {
        console.log("8. [nextTick inside I/O] process.nextTick() runs immediately after I/O callback");
      });
    });

    console.log("2. [Sync] Script end (call stack cleared)");
  });
}

if (require.main === module) {
  runEventLoopVisualization();
}

module.exports = { runEventLoopVisualization };
