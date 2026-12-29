const EventEmitter = require("events");

/**
 * Minimal DOM-like Element abstraction built on Node's EventEmitter.
 * Supports addEventListener, removeEventListener, dispatchEvent, and parent bubbling.
 */
class VirtualDOMElement {
  constructor(tagName, id = "") {
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.parent = null;
    this._emitter = new EventEmitter();
  }

  appendChild(child) {
    child.parent = this;
    return child;
  }

  addEventListener(eventType, handler) {
    this._emitter.on(eventType, handler);
  }

  removeEventListener(eventType, handler) {
    this._emitter.off(eventType, handler);
  }

  dispatchEvent(eventType, detail = {}) {
    let propagationStopped = false;

    const event = {
      type: eventType,
      target: this,
      currentTarget: this,
      detail,
      stopPropagation() {
        propagationStopped = true;
      }
    };

    let current = this;
    while (current && !propagationStopped) {
      event.currentTarget = current;
      current._emitter.emit(eventType, event);
      current = current.parent;
    }

    return event;
  }
}

function runDomLikeEventDemo() {
  console.log("=== Part 2: DOM-like Event Handling in Node.js ===");

  const form = new VirtualDOMElement("form", "studentForm");
  const submitButton = new VirtualDOMElement("button", "submitBtn");
  const nameInput = new VirtualDOMElement("input", "nameInput");

  form.appendChild(nameInput);
  form.appendChild(submitButton);

  form.addEventListener("click", (e) => {
    console.log(
      `[Bubbled to <${e.currentTarget.tagName}#${e.currentTarget.id}>] from <${e.target.tagName}#${e.target.id}>`
    );
  });

  const onInput = (e) => {
    console.log(
      `[<${e.target.tagName}#${e.target.id}> input] value = "${e.detail.value}"`
    );
  };
  nameInput.addEventListener("input", onInput);

  submitButton.addEventListener("click", (e) => {
    console.log(
      `[<${e.target.tagName}#${e.target.id}> click] Button clicked -> "${e.detail.label}"`
    );
  });

  form.addEventListener("submit", (e) => {
    console.log(
      `[<${e.target.tagName}#${e.target.id}> submit] Form submitted for student: ${e.detail.studentName}`
    );
  });

  nameInput.dispatchEvent("input", { value: "Zaid Khan" });
  nameInput.removeEventListener("input", onInput);
  // Listener removed, so this produces no output
  nameInput.dispatchEvent("input", { value: "Ignored" });

  submitButton.dispatchEvent("click", { label: "Save Student" });
  form.dispatchEvent("submit", { studentName: "Zaid Khan" });
}

if (require.main === module) {
  runDomLikeEventDemo();
}

module.exports = { VirtualDOMElement, runDomLikeEventDemo };
