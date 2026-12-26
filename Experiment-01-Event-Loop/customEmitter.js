'use strict';

const EventEmitter = require('events');
const readline = require('readline');

class CustomEventEmitter extends EventEmitter {
  constructor() {
    super();
    this.greetCount = 0;
    this.exited = false;
  }

  greet(name = 'Guest') {
    if (this.exited) {
      console.log(`[warn] Ignored greet("${name}") because emitter has already exited.`);
      return false;
    }

    const cleanName = String(name).trim() || 'Guest';
    this.greetCount += 1;

    return this.emit('greet', {
      name: cleanName,
      message: `Hello, ${cleanName}! Welcome to the Node.js EventEmitter demo.`,
      count: this.greetCount,
      timestamp: new Date().toISOString(),
    });
  }

  exit(reason = 'Normal shutdown', code = 0) {
    this.exited = true;

    return this.emit('exit', {
      reason: String(reason).trim() || 'Normal shutdown',
      code,
      timestamp: new Date().toISOString(),
    });
  }
}

function normalizeGreetPayload(payload) {
  if (payload && typeof payload === 'object') {
    return payload;
  }
  const name = payload ? String(payload) : 'Guest';
  return {
    name,
    message: `Hello, ${name}!`,
    count: null,
    timestamp: new Date().toISOString(),
  };
}

function normalizeExitPayload(payload) {
  if (payload && typeof payload === 'object') {
    return payload;
  }
  return {
    reason: payload ? String(payload) : 'Normal shutdown',
    code: 0,
    timestamp: new Date().toISOString(),
  };
}

function attachDefaultListeners(emitter) {
  const analyticsListener = (payload) => {
    const info = normalizeGreetPayload(payload);
    const label = info.count !== null ? `#${info.count}` : 'direct';
    console.log(`  [audit] Recorded greet (${label}) for "${info.name}" at ${info.timestamp}`);
  };

  emitter.once('greet', (payload) => {
    const info = normalizeGreetPayload(payload);
    console.log(`  [once:greet] First greeting triggered for ${info.name}!`);
  });

  emitter.on('greet', (payload) => {
    const info = normalizeGreetPayload(payload);
    console.log(`  [on:greet] ${info.message}`);
  });

  emitter.on('greet', analyticsListener);

  emitter.once('exit', (payload) => {
    const info = normalizeExitPayload(payload);
    console.log(`  [once:exit] Exiting: "${info.reason}" (code=${info.code}) at ${info.timestamp}`);
    console.log(`  [once:exit] Total greet() calls: ${emitter.greetCount}`);
  });

  return { analyticsListener };
}

function runCustomEmitterDemo() {
  console.log('==============================================================');
  console.log(' 1. CUSTOM EVENTEMITTER ("greet" & "exit")');
  console.log('==============================================================');

  const emitter = new CustomEventEmitter();
  const { analyticsListener } = attachDefaultListeners(emitter);

  console.log('\n-> Triggering emitter.greet("Aarav"):');
  emitter.greet('Aarav');

  console.log('\n-> Removing [audit] listener with off("greet", analyticsListener)...');
  emitter.off('greet', analyticsListener);

  console.log('-> Triggering emitter.greet("Diya") (once and audit listeners will not fire):');
  emitter.greet('Diya');

  console.log('\n-> Triggering direct emitter.emit("greet", "Sam"):');
  emitter.emit('greet', 'Sam');

  console.log('\n-> Listener counts before exit:');
  console.log(`  greet listeners: ${emitter.listenerCount('greet')}`);
  console.log(`  exit listeners : ${emitter.listenerCount('exit')}`);

  console.log('\n-> Triggering emitter.exit("Demo complete", 0):');
  emitter.exit('Demo complete', 0);

  console.log('\n-> Trying emitter.greet("Late User") after exit:');
  emitter.greet('Late User');

  console.log('\n-> Trying emitter.exit("Second exit", 1) (once listener already removed):');
  const exitHandled = emitter.exit('Second exit', 1);
  console.log(`  exit event had active listeners: ${exitHandled}`);
}

function runInteractiveMode() {
  const emitter = new CustomEventEmitter();
  attachDefaultListeners(emitter);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'emitter> ',
  });

  console.log('Interactive CustomEventEmitter');
  console.log('Commands: "greet [name]" | "exit [reason]"');
  rl.prompt();

  rl.on('line', (line) => {
    const trimmed = line.trim();
    const [command, ...rest] = trimmed.split(/\s+/);
    const arg = rest.join(' ');

    if (!command) {
      rl.prompt();
      return;
    }

    if (command.toLowerCase() === 'greet') {
      emitter.greet(arg || 'Guest');
      rl.prompt();
      return;
    }

    if (command.toLowerCase() === 'exit') {
      emitter.exit(arg || 'User typed exit', 0);
      rl.close();
      return;
    }

    console.log(`Unknown command "${command}". Try "greet Alice" or "exit".`);
    rl.prompt();
  });

  rl.on('close', () => {
    if (!emitter.exited) {
      emitter.exit('Input stream closed', 0);
    }
  });
}

if (require.main === module) {
  if (process.argv.includes('--interactive') || process.argv.includes('-i')) {
    runInteractiveMode();
  } else {
    runCustomEmitterDemo();
  }
}

module.exports = { CustomEventEmitter, runCustomEmitterDemo, runInteractiveMode };
