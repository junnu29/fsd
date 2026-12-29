const EventEmitter = require("events");

/**
 * Custom EventEmitter supporting "greet" and "exit" events.
 */
class GreeterEmitter extends EventEmitter {
  greet(name = "Student") {
    this.emit("greet", {
      name,
      timestamp: new Date().toISOString()
    });
  }

  exit(reason = "Session completed") {
    this.emit("exit", {
      reason,
      code: 0,
      timestamp: new Date().toISOString()
    });
  }
}

function runCustomEventEmitterDemo() {
  console.log("=== Part 1: Custom EventEmitter (greet & exit) ===");
  const emitter = new GreeterEmitter();

  emitter.on("greet", ({ name, timestamp }) => {
    console.log(`[greet] Hello, ${name}! Welcome to Node.js Events (${timestamp})`);
  });

  emitter.once("exit", ({ reason, code, timestamp }) => {
    console.log(`[exit] Goodbye! Reason: "${reason}" | Exit code: ${code} (${timestamp})`);
  });

  emitter.greet("Zaid");
  emitter.greet("Developer");
  emitter.exit("All greetings delivered");
  // Second exit will not trigger because .once() was used
  emitter.exit("Duplicate exit ignored");
}

if (require.main === module) {
  runCustomEventEmitterDemo();
}

module.exports = { GreeterEmitter, runCustomEventEmitterDemo };
