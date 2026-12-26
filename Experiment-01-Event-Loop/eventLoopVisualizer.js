'use strict';

const fs = require('fs');

const QUEUE_STYLES = {
  SYNC: { tag: 'SYNC     ', indent: 0, marker: '####' },
  IO_POLL: { tag: 'I/O POLL ', indent: 0, marker: '====' },
  NEXT_TICK: { tag: 'NEXT_TICK', indent: 1, marker: '>>>>' },
  MICROTASK: { tag: 'PROMISE  ', indent: 2, marker: '~~~~' },
  TIMERS: { tag: 'TIMERS   ', indent: 3, marker: '++++' },
  CHECK: { tag: 'CHECK    ', indent: 4, marker: '----' },
};

function createTimeline(totalCallbacks, onComplete) {
  const start = process.hrtime.bigint();
  const entries = [];
  let remaining = totalCallbacks;

  return {
    record(queue, label) {
      const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
      entries.push({ queue, label, elapsedMs });
      remaining -= 1;

      if (remaining === 0) {
        onComplete(entries);
      }
    },
  };
}

function renderTimeline(title, note, entries) {
  console.log(`\n${title}`);
  console.log(`  ${note}`);
  console.log('  --------------------------------------------------------------------------');
  console.log('  #   TIME       QUEUE       EXECUTION FLOW');
  console.log('  --------------------------------------------------------------------------');

  entries.forEach((entry, index) => {
    const step = String(index + 1).padStart(2, '0');
    const time = `+${entry.elapsedMs.toFixed(2)}ms`.padStart(8);
    const style = QUEUE_STYLES[entry.queue] || { tag: entry.queue.padEnd(9), indent: 0, marker: '....' };
    const pad = '  '.repeat(style.indent);
    console.log(`  ${step}  ${time}  [${style.tag}]  ${pad}${style.marker} ${entry.label}`);
  });

  console.log('  --------------------------------------------------------------------------');
}

function renderEventLoopDiagram() {
  console.log('\nNode.js Event Loop Execution Order Diagram');
  console.log('  +----------------------------------------------------------------------+');
  console.log('  |  [0] Synchronous Call Stack                                          |');
  console.log('  |       |                                                              |');
  console.log('  |       v  (drain before entering / between every phase!)              |');
  console.log('  |  [*] process.nextTick() Queue  -->  Promise Microtask Queue          |');
  console.log('  |       |                                                              |');
  console.log('  |       v                                                              |');
  console.log('  |  +-> [1] Timers           (setTimeout, setInterval)                  |');
  console.log('  |  |        |  -> drain nextTick & Promise microtasks                  |');
  console.log('  |  |   [2] Pending I/O      (deferred system callbacks)                |');
  console.log('  |  |        |  -> drain nextTick & Promise microtasks                  |');
  console.log('  |  |   [3] Idle / Prepare   (internal libuv use)                       |');
  console.log('  |  |        |                                                          |');
  console.log('  |  |   [4] Poll             (fs.readFile, network I/O callbacks)       |');
  console.log('  |  |        |  -> drain nextTick & Promise microtasks                  |');
  console.log('  |  |   [5] Check            (setImmediate)                             |');
  console.log('  |  |        |  -> drain nextTick & Promise microtasks                  |');
  console.log('  |  +-- [6] Close Callbacks  (socket.on("close"))                       |');
  console.log('  +----------------------------------------------------------------------+');
  console.log('  Key takeaways:');
  console.log('   1. Synchronous code always runs first.');
  console.log('   2. process.nextTick() runs before Promise microtasks, timers, and check.');
  console.log('   3. At top level, setTimeout(0) vs setImmediate() order is non-deterministic.');
  console.log('   4. Inside an I/O callback (Poll), setImmediate() ALWAYS precedes setTimeout(0).');
}

function runTopLevelScenario() {
  return new Promise((resolve) => {
   
    const timeline = createTimeline(9, (entries) => {
      renderTimeline(
        'Scenario A: Top-Level (Main Module) Scheduling',
        'Note: setTimeout(0) and setImmediate() order can vary across runs at top level.',
        entries
      );
      resolve(entries);
    });

    timeline.record('SYNC', 'Start synchronous code');

    setTimeout(() => {
      timeline.record('TIMERS', 'setTimeout(fn, 0)');
      process.nextTick(() => {
        timeline.record('NEXT_TICK', 'nested nextTick inside setTimeout');
      });
    }, 0);

    setImmediate(() => {
      timeline.record('CHECK', 'setImmediate(fn)');
      process.nextTick(() => {
        timeline.record('NEXT_TICK', 'nested nextTick inside setImmediate');
      });
    });

    process.nextTick(() => {
      timeline.record('NEXT_TICK', 'process.nextTick #1');
      process.nextTick(() => {
        timeline.record('NEXT_TICK', 'process.nextTick #2 (queued inside #1, still drains first)');
      });
    });

    Promise.resolve().then(() => {
      timeline.record('MICROTASK', 'Promise.resolve().then()');
    });

    timeline.record('SYNC', 'End synchronous code');
  });
}

function runIOCallbackScenario() {
  return new Promise((resolve, reject) => {
    fs.readFile(__filename, 'utf8', (err) => {
      if (err) {
        reject(err);
        return;
      }
      const timeline = createTimeline(6, (entries) => {
        renderTimeline(
          'Scenario B: Inside fs.readFile() Callback (I/O Poll Phase)',
          'Deterministic order: nextTick -> Promise -> setImmediate -> setTimeout(0).',
          entries
        );
        resolve(entries);
      });

      timeline.record('IO_POLL', 'Entered fs.readFile callback (Poll phase)');

      setTimeout(() => {
        timeline.record('TIMERS', 'setTimeout(fn, 0) [waits for next loop iteration]');
      }, 0);

      setImmediate(() => {
        timeline.record('CHECK', 'setImmediate(fn) [runs immediately after Poll phase]');
      });

      process.nextTick(() => {
        timeline.record('NEXT_TICK', 'process.nextTick() [runs before leaving Poll]');
      });

      Promise.resolve().then(() => {
        timeline.record('MICROTASK', 'Promise.resolve().then() [runs after nextTick]');
      });

      timeline.record('IO_POLL', 'Finished fs.readFile synchronous body');
    });
  });
}

async function runEventLoopVisualizer() {
  console.log('\n==============================================================');
  console.log(' 3. EVENT LOOP VISUALIZER (setTimeout, setImmediate, nextTick)');
  console.log('==============================================================');

  await runTopLevelScenario();
  await runIOCallbackScenario();
  renderEventLoopDiagram();
}

if (require.main === module) {
  runEventLoopVisualizer().catch((err) => {
    console.error('Event loop visualizer failed:', err);
    process.exitCode = 1;
  });
}

module.exports = { runEventLoopVisualizer, runTopLevelScenario, runIOCallbackScenario };
