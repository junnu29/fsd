const { runCustomEventEmitterDemo } = require("./1_custom_event_emitter");
const { runDomLikeEventDemo } = require("./2_dom_like_events");
const { runEventLoopVisualization } = require("./3_event_loop_visualization");

async function main() {
  runCustomEventEmitterDemo();
  console.log("");
  runDomLikeEventDemo();
  console.log("");
  await runEventLoopVisualization();
}

main();
