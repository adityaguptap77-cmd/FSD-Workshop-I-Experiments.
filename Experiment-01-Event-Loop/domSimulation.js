'use strict';

const EventEmitter = require('events');

const EVENT_PHASE = Object.freeze({
  NONE: 0,
  CAPTURING_PHASE: 1,
  AT_TARGET: 2,
  BUBBLING_PHASE: 3,
});

const PHASE_NAMES = {
  [EVENT_PHASE.NONE]: 'NONE',
  [EVENT_PHASE.CAPTURING_PHASE]: 'CAPTURE',
  [EVENT_PHASE.AT_TARGET]: 'TARGET',
  [EVENT_PHASE.BUBBLING_PHASE]: 'BUBBLE',
};

class DOMEvent {
  constructor(type, options = {}) {
    this.type = type;
    this.bubbles = options.bubbles !== undefined ? Boolean(options.bubbles) : true;
    this.cancelable = options.cancelable !== undefined ? Boolean(options.cancelable) : true;
    this.detail = options.detail !== undefined ? options.detail : null;

    this.target = null;
    this.currentTarget = null;
    this.eventPhase = EVENT_PHASE.NONE;
    this.defaultPrevented = false;
    this.propagationStopped = false;
    this.immediatePropagationStopped = false;
    this.timestamp = Date.now();
  }

  preventDefault() {
    if (this.cancelable) {
      this.defaultPrevented = true;
    }
  }

  stopPropagation() {
    this.propagationStopped = true;
  }

  stopImmediatePropagation() {
    this.propagationStopped = true;
    this.immediatePropagationStopped = true;
  }
}


class DOMElement {
  constructor(tagName, id = '') {
    this.tagName = tagName.toLowerCase();
    this.id = id;
    this.parentElement = null;
    this.children = [];

    this._emitter = new EventEmitter();

    this._records = [];
  }

  get label() {
    return this.id ? `${this.tagName}#${this.id}` : this.tagName;
  }

  appendChild(child) {
    if (child.parentElement) {
      child.parentElement.children = child.parentElement.children.filter((node) => node !== child);
    }
    child.parentElement = this;
    this.children.push(child);
    return child;
  }

  _channelName(type, capture) {
    return `${capture ? 'capture' : 'bubble'}:${type}`;
  }

  addEventListener(type, listener, options = false) {
    if (typeof listener !== 'function') {
      throw new TypeError('Listener must be a function');
    }

    const opts = typeof options === 'boolean' ? { capture: options } : options || {};
    const capture = Boolean(opts.capture);
    const once = Boolean(opts.once);
    const duplicate = this._records.find(
      (rec) => rec.type === type && rec.listener === listener && rec.capture === capture
    );
    if (duplicate) {
      return;
    }

    const channel = this._channelName(type, capture);
    const record = { type, listener, capture, once, channel, wrapper: null };

    const wrapper = (event) => {
      if (once) {
        this._records = this._records.filter((rec) => rec !== record);
      }
      if (event.immediatePropagationStopped) {
        return;
      }
      listener.call(this, event);
    };

    record.wrapper = wrapper;
    this._records.push(record);

    if (once) {
      this._emitter.once(channel, wrapper);
    } else {
      this._emitter.on(channel, wrapper);
    }
  }

  removeEventListener(type, listener, options = false) {
    const opts = typeof options === 'boolean' ? { capture: options } : options || {};
    const capture = Boolean(opts.capture);

    const index = this._records.findIndex(
      (rec) => rec.type === type && rec.listener === listener && rec.capture === capture
    );
    if (index === -1) {
      return false;
    }

    const [removed] = this._records.splice(index, 1);
    this._emitter.removeListener(removed.channel, removed.wrapper);
    return true;
  }

  _buildAncestorPath() {
    const path = [];
    let current = this;
    while (current) {
      path.unshift(current);
      current = current.parentElement;
    }
    return path;
  }

  dispatchEvent(event) {
    if (!(event instanceof DOMEvent)) {
      throw new TypeError('Argument to dispatchEvent must be a DOMEvent instance');
    }

    const path = this._buildAncestorPath();
    const ancestors = path.slice(0, -1);

    event.target = this;
    event.defaultPrevented = false;
    event.propagationStopped = false;
    event.immediatePropagationStopped = false;

    event.eventPhase = EVENT_PHASE.CAPTURING_PHASE;
    for (const node of ancestors) {
      event.currentTarget = node;
      node._emitter.emit(node._channelName(event.type, true), event);
      if (event.propagationStopped) {
        break;
      }
    }

    if (!event.propagationStopped) {
      event.eventPhase = EVENT_PHASE.AT_TARGET;
      event.currentTarget = this;
      this._emitter.emit(this._channelName(event.type, true), event);
      if (!event.immediatePropagationStopped) {
        this._emitter.emit(this._channelName(event.type, false), event);
      }
    }

    if (event.bubbles && !event.propagationStopped) {
      event.eventPhase = EVENT_PHASE.BUBBLING_PHASE;
      for (let i = ancestors.length - 1; i >= 0; i -= 1) {
        const node = ancestors[i];
        event.currentTarget = node;
        node._emitter.emit(node._channelName(event.type, false), event);
        if (event.propagationStopped) {
          break;
        }
      }
    }

    event.currentTarget = null;
    event.eventPhase = EVENT_PHASE.NONE;

    return !event.defaultPrevented;
  }
}

function logPhase(event, note = '') {
  const phase = PHASE_NAMES[event.eventPhase];
  const suffix = note ? ` -- ${note}` : '';
  console.log(
    `  [${phase.padEnd(7)}] ${event.currentTarget.label} received "${event.type}" (target: ${event.target.label})${suffix}`
  );
}

function runDOMSimulationDemo() {
  console.log('\n==============================================================');
  console.log(' 2. DOM-LIKE EVENT HANDLING (USING NODE.JS events MODULE)');
  console.log('==============================================================');

  const doc = new DOMElement('document');
  const app = doc.appendChild(new DOMElement('div', 'app'));
  const form = app.appendChild(new DOMElement('form', 'login-form'));
  const submitBtn = form.appendChild(new DOMElement('button', 'submit-btn'));

  doc.addEventListener('click', (e) => logPhase(e, 'analytics capture'), { capture: true });
  doc.addEventListener('click', (e) => logPhase(e, 'global click logger'));

  app.addEventListener('click', (e) => logPhase(e, 'app capture'), { capture: true });
  const appBubbleHandler = (e) => logPhase(e, 'app bubble handler');
  app.addEventListener('click', appBubbleHandler);

  form.addEventListener('click', (e) => logPhase(e, 'form bubble handler'));

  submitBtn.addEventListener('click', (e) => logPhase(e, 'primary button handler'));
  submitBtn.addEventListener('click', (e) => logPhase(e, 'first click only (once)'), { once: true });

  console.log('\nDOM Tree: document -> div#app -> form#login-form -> button#submit-btn');

  
  console.log('\n-> Scenario A: Dispatching click on button#submit-btn (capture -> target -> bubble):');
  submitBtn.dispatchEvent(new DOMEvent('click', { bubbles: true }));

  console.log('\n-> Scenario B: Removing div#app bubble handler, then clicking button#submit-btn again:');
  app.removeEventListener('click', appBubbleHandler);
  submitBtn.dispatchEvent(new DOMEvent('click', { bubbles: true }));

  console.log('\n-> Scenario C: Stopping propagation on form#login-form during bubbling:');
  const stopAtForm = (e) => {
    logPhase(e, 'calling stopPropagation()');
    e.stopPropagation();
  };
  form.addEventListener('click', stopAtForm);
  submitBtn.dispatchEvent(new DOMEvent('click', { bubbles: true }));
  form.removeEventListener('click', stopAtForm);

  
  console.log('\n-> Scenario D: Cancelable "submit" event with preventDefault():');
  form.addEventListener('submit', (e) => {
    logPhase(e, 'validation failed -> calling preventDefault()');
    e.preventDefault();
  });
  const submitEvent = new DOMEvent('submit', { bubbles: true, cancelable: true });
  const shouldPerformDefault = form.dispatchEvent(submitEvent);
  console.log(
    `  defaultPrevented=${submitEvent.defaultPrevented}, dispatchEvent returned ${shouldPerformDefault}`
  );

  console.log('\n-> Scenario E: Non-bubbling custom event "theme-change" on div#app:');
  doc.addEventListener('theme-change', (e) => logPhase(e, 'document should NOT see this'));
  app.addEventListener('theme-change', (e) => logPhase(e, `theme=${e.detail.theme}`));
  app.dispatchEvent(new DOMEvent('theme-change', { bubbles: false, detail: { theme: 'dark' } }));
}

if (require.main === module) {
  runDOMSimulationDemo();
}

module.exports = { DOMElement, DOMEvent, EVENT_PHASE, runDOMSimulationDemo };
