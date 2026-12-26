'use strict';

const { runCustomEmitterDemo } = require('./customEmitter');
const { runDOMSimulationDemo } = require('./domSimulation');
const { runEventLoopVisualizer } = require('./eventLoopVisualizer');

async function main() {
  runCustomEmitterDemo();
  runDOMSimulationDemo();
  await runEventLoopVisualizer();
}

main().catch((err) => {
  console.error('Experiment failed:', err);
  process.exitCode = 1;
});
