// Minimal zero-dependency DOM and event stub for Node v22 node:test verification.
// Shared by tests/widgets.test.mjs (Task 2) and tests/present-controller.test.mjs (Task 3).

function camelToKebab(name) {
  return String(name).replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
}

function kebabToCamel(name) {
  return String(name).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
}

function parseSimpleSelector(part) {
  const spec = { tag: null, id: null, classes: [], attrs: [] };
  let rest = part.trim();

  const tagMatch = rest.match(/^[a-zA-Z0-9_-]+/);
  if (tagMatch) {
    spec.tag = tagMatch[0].toLowerCase();
    rest = rest.slice(tagMatch[0].length);
  }

  const tokenRe = /#([a-zA-Z0-9_-]+)|\.([a-zA-Z0-9_-]+)|\[([^\]=\s]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]/g;
  let match;
  while ((match = tokenRe.exec(rest)) !== null) {
    if (match[1]) {
      spec.id = match[1];
    } else if (match[2]) {
      spec.classes.push(match[2]);
    } else if (match[3]) {
      const val =
        match[4] !== undefined
          ? match[4]
          : match[5] !== undefined
            ? match[5]
            : match[6] !== undefined
              ? match[6]
              : null;
      spec.attrs.push({ name: match[3], value: val });
    }
  }
  return spec;
}

function matchesSimple(el, spec) {
  if (!el || el.nodeType !== 1) return false;
  if (spec.tag && el.tagName.toLowerCase() !== spec.tag) return false;
  if (spec.id && el.id !== spec.id) return false;
  for (const cls of spec.classes) {
    if (!el.classList.contains(cls)) return false;
  }
  for (const attr of spec.attrs) {
    const val = el.getAttribute(attr.name);
    if (val === null) return false;
    if (attr.value !== null && val !== attr.value) return false;
  }
  return true;
}

function matchesChain(el, parts) {
  if (parts.length === 0) return false;
  if (!matchesSimple(el, parts[parts.length - 1])) return false;
  let cursor = el.parentElement;
  for (let i = parts.length - 2; i >= 0; i--) {
    let found = false;
    while (cursor) {
      if (matchesSimple(cursor, parts[i])) {
        found = true;
        cursor = cursor.parentElement;
        break;
      }
      cursor = cursor.parentElement;
    }
    if (!found) return false;
  }
  return true;
}

function matchesSelector(el, selector) {
  const groups = String(selector)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const group of groups) {
    const parts = group.split(/\s+/).filter(Boolean).map(parseSimpleSelector);
    if (matchesChain(el, parts)) return true;
  }
  return false;
}

function createClassList(el) {
  function readTokens() {
    const raw = el.attributes.class || "";
    return raw.trim() ? raw.trim().split(/\s+/) : [];
  }
  function writeTokens(tokens) {
    const next = tokens.join(" ");
    if (next) {
      el.attributes.class = next;
    } else {
      delete el.attributes.class;
    }
  }
  return {
    add(...names) {
      const tokens = readTokens();
      for (const name of names) {
        if (name && !tokens.includes(name)) tokens.push(name);
      }
      writeTokens(tokens);
    },
    remove(...names) {
      const tokens = readTokens().filter((t) => !names.includes(t));
      writeTokens(tokens);
    },
    toggle(name, force) {
      const has = readTokens().includes(name);
      const shouldAdd = force !== undefined ? Boolean(force) : !has;
      if (shouldAdd) {
        this.add(name);
      } else {
        this.remove(name);
      }
      return shouldAdd;
    },
    contains(name) {
      return readTokens().includes(name);
    }
  };
}

class FakeElement {
  constructor(tagName, ownerDocument, namespaceURI = null) {
    this.nodeType = 1;
    this.tagName = namespaceURI ? String(tagName) : String(tagName).toUpperCase();
    this.namespaceURI = namespaceURI;
    this.ownerDocument = ownerDocument;
    this.attributes = Object.create(null);
    this.style = Object.create(null);
    this._nodes = [];
    this.children = [];
    this.parentElement = null;
    this._listeners = Object.create(null);
    this.classList = createClassList(this);
    this.dataset = new Proxy(
      {},
      {
        get: (_, prop) => {
          if (typeof prop !== "string") return undefined;
          return this.attributes["data-" + camelToKebab(prop)];
        },
        set: (_, prop, value) => {
          if (typeof prop === "string") {
            this.setAttribute("data-" + camelToKebab(prop), String(value));
          }
          return true;
        },
        deleteProperty: (_, prop) => {
          if (typeof prop === "string") {
            this.removeAttribute("data-" + camelToKebab(prop));
          }
          return true;
        },
        ownKeys: () =>
          Object.keys(this.attributes)
            .filter((k) => k.startsWith("data-"))
            .map((k) => kebabToCamel(k.slice(5))),
        getOwnPropertyDescriptor: (_, prop) => {
          if (typeof prop !== "string") return undefined;
          const attr = "data-" + camelToKebab(prop);
          if (!(attr in this.attributes)) return undefined;
          return { enumerable: true, configurable: true, value: this.attributes[attr] };
        }
      }
    );
  }

  get id() {
    return this.attributes.id || "";
  }

  set id(value) {
    if (value === "" || value === null || value === undefined) {
      delete this.attributes.id;
    } else {
      this.attributes.id = String(value);
    }
  }

  get className() {
    return this.attributes.class || "";
  }

  set className(value) {
    const str = value == null ? "" : String(value).trim();
    if (str) {
      this.attributes.class = str;
    } else {
      delete this.attributes.class;
    }
  }

  get hidden() {
    return "hidden" in this.attributes;
  }

  set hidden(value) {
    if (value) {
      this.attributes.hidden = "";
    } else {
      delete this.attributes.hidden;
    }
  }

  get type() {
    return this.attributes.type || "";
  }

  set type(value) {
    this.setAttribute("type", value);
  }

  get href() {
    return this.attributes.href || "";
  }

  set href(value) {
    this.setAttribute("href", value);
  }

  setAttribute(name, value) {
    const key = String(name);
    this.attributes[key] = String(value);
  }

  getAttribute(name) {
    const key = String(name);
    return key in this.attributes ? this.attributes[key] : null;
  }

  hasAttribute(name) {
    return String(name) in this.attributes;
  }

  removeAttribute(name) {
    delete this.attributes[String(name)];
  }

  appendChild(node) {
    if (node && node.nodeType === 1) {
      if (node.parentElement) {
        node.parentElement.removeChild(node);
      }
      node.parentElement = this;
      this.children.push(node);
      this._nodes.push(node);
      return node;
    }
    if (node && node.nodeType === 3) {
      this._nodes.push(node);
      return node;
    }
    const textNode = { nodeType: 3, textContent: String(node) };
    this._nodes.push(textNode);
    return textNode;
  }

  removeChild(node) {
    const idx = this._nodes.indexOf(node);
    if (idx !== -1) this._nodes.splice(idx, 1);
    const cIdx = this.children.indexOf(node);
    if (cIdx !== -1) {
      this.children.splice(cIdx, 1);
      node.parentElement = null;
    }
    return node;
  }

  append(...nodes) {
    for (const node of nodes) {
      if (node === null || node === undefined) continue;
      if (typeof node === "string" || typeof node === "number") {
        this._nodes.push({ nodeType: 3, textContent: String(node) });
      } else {
        this.appendChild(node);
      }
    }
  }

  replaceChildren(...nodes) {
    for (const child of this.children) {
      child.parentElement = null;
    }
    this._nodes = [];
    this.children = [];
    this.append(...nodes);
  }

  remove() {
    if (this.parentElement) {
      this.parentElement.removeChild(this);
    }
  }

  get textContent() {
    let out = "";
    for (const node of this._nodes) {
      out += node.textContent;
    }
    return out;
  }

  set textContent(value) {
    for (const child of this.children) {
      child.parentElement = null;
    }
    this._nodes = [];
    this.children = [];
    const str = value === null || value === undefined ? "" : String(value);
    if (str.length > 0) {
      this._nodes.push({ nodeType: 3, textContent: str });
    }
  }

  get innerHTML() {
    return this._nodes
      .map((n) => (n.nodeType === 3 ? n.textContent : n.outerHTML))
      .join("");
  }

  set innerHTML(value) {
    this.replaceChildren();
    const raw = value === null || value === undefined ? "" : String(value);
    if (!raw) return;
    // Minimal parser for simple HTML snippets used by tests/controllers; widgets use DOM APIs.
    const stack = [this];
    const tokenRe = /<\/([a-zA-Z0-9_-]+)\s*>|<([a-zA-Z0-9_-]+)([^>]*?)(\/?)>|([^<]+)/g;
    let match;
    while ((match = tokenRe.exec(raw)) !== null) {
      const parent = stack[stack.length - 1];
      if (match[1]) {
        if (stack.length > 1) stack.pop();
      } else if (match[2]) {
        const el = this.ownerDocument.createElement(match[2]);
        const attrStr = match[3] || "";
        const attrRe = /([a-zA-Z0-9_:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
        let am;
        while ((am = attrRe.exec(attrStr)) !== null) {
          const val = am[2] ?? am[3] ?? am[4] ?? "";
          el.setAttribute(am[1], val);
        }
        parent.appendChild(el);
        const selfClosing =
          match[4] === "/" ||
          /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i.test(match[2]);
        if (!selfClosing) stack.push(el);
      } else if (match[5]) {
        parent._nodes.push({ nodeType: 3, textContent: match[5] });
      }
    }
  }

  get outerHTML() {
    const tag = this.tagName.toLowerCase();
    const attrs = Object.keys(this.attributes)
      .map((k) => ` ${k}="${this.attributes[k]}"`)
      .join("");
    return `<${tag}${attrs}>${this.innerHTML}</${tag}>`;
  }

  addEventListener(type, listener) {
    if (!this._listeners[type]) this._listeners[type] = [];
    if (!this._listeners[type].includes(listener)) {
      this._listeners[type].push(listener);
    }
  }

  removeEventListener(type, listener) {
    if (!this._listeners[type]) return;
    this._listeners[type] = this._listeners[type].filter((fn) => fn !== listener);
  }

  dispatchEvent(event) {
    const evt = Object.assign(
      {
        target: this,
        bubbles: true,
        defaultPrevented: false,
        _stopped: false,
        preventDefault() {
          this.defaultPrevented = true;
        },
        stopPropagation() {
          this._stopped = true;
        }
      },
      event
    );
    let node = this;
    while (node && !evt._stopped) {
      evt.currentTarget = node;
      const list = (node._listeners[evt.type] || []).slice();
      for (const fn of list) {
        fn.call(node, evt);
        if (evt._stopped) break;
      }
      if (!evt.bubbles) break;
      node = node.parentElement;
    }
    return !evt.defaultPrevented;
  }

  click() {
    this.dispatchEvent({ type: "click", target: this, bubbles: true });
  }

  focus() {
    if (this.ownerDocument) {
      this.ownerDocument.activeElement = this;
    }
    this.dispatchEvent({ type: "focus", target: this, bubbles: false });
  }

  matches(selector) {
    return matchesSelector(this, selector);
  }

  closest(selector) {
    let cursor = this;
    while (cursor) {
      if (matchesSelector(cursor, selector)) return cursor;
      cursor = cursor.parentElement;
    }
    return null;
  }

  querySelectorAll(selector) {
    const out = [];
    const walk = (node) => {
      for (const child of node.children) {
        if (matchesSelector(child, selector)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  requestFullscreen() {
    if (this.ownerDocument) {
      this.ownerDocument.fullscreenElement = this;
    }
    return Promise.resolve();
  }
}

export function createFakeDom(initialHash = "") {
  const docListeners = Object.create(null);
  const winListeners = Object.create(null);

  const document = {
    nodeType: 9,
    documentElement: null,
    body: null,
    activeElement: null,
    fullscreenElement: null,
    createElement(tag) {
      if (!/^[a-zA-Z][a-zA-Z0-9-]*$/.test(String(tag || ""))) {
        throw new Error(`InvalidCharacterError: The tag name provided ('${tag}') is not a valid name.`);
      }
      return new FakeElement(tag, document, null);
    },
    createElementNS(ns, tag) {
      if (!/^[a-zA-Z][a-zA-Z0-9:-]*$/.test(String(tag || ""))) {
        throw new Error(`InvalidCharacterError: The tag name provided ('${tag}') is not a valid name.`);
      }
      return new FakeElement(tag, document, ns);
    },
    createTextNode(text) {
      return { nodeType: 3, textContent: String(text) };
    },
    getElementById(id) {
      if (!id) return null;
      const walk = (node) => {
        for (const child of node.children) {
          if (child.id === id) return child;
          const found = walk(child);
          if (found) return found;
        }
        return null;
      };
      return walk(document.documentElement);
    },
    querySelector(selector) {
      return document.documentElement.querySelector(selector);
    },
    querySelectorAll(selector) {
      return document.documentElement.querySelectorAll(selector);
    },
    addEventListener(type, listener) {
      if (!docListeners[type]) docListeners[type] = [];
      if (!docListeners[type].includes(listener)) docListeners[type].push(listener);
    },
    removeEventListener(type, listener) {
      if (!docListeners[type]) return;
      docListeners[type] = docListeners[type].filter((fn) => fn !== listener);
    },
    dispatchEvent(event) {
      const evt = Object.assign(
        {
          target: document.activeElement || document.body,
          defaultPrevented: false,
          preventDefault() {
            this.defaultPrevented = true;
          },
          stopPropagation() {}
        },
        event
      );
      const list = (docListeners[evt.type] || []).slice();
      for (const fn of list) {
        fn.call(document, evt);
      }
      return !evt.defaultPrevented;
    },
    dispatchKey(key, extra = {}) {
      return document.dispatchEvent(
        Object.assign(
          {
            type: "keydown",
            key,
            altKey: false,
            ctrlKey: false,
            metaKey: false,
            shiftKey: false,
            target: extra.target || document.activeElement || document.body
          },
          extra
        )
      );
    },
    exitFullscreen() {
      document.fullscreenElement = null;
      return Promise.resolve();
    }
  };

  document.documentElement = new FakeElement("html", document, null);
  document.body = new FakeElement("body", document, null);
  document.documentElement.appendChild(document.body);
  document.activeElement = document.body;

  const window = {
    document,
    location: { hash: initialHash },
    addEventListener(type, listener) {
      if (!winListeners[type]) winListeners[type] = [];
      if (!winListeners[type].includes(listener)) winListeners[type].push(listener);
    },
    removeEventListener(type, listener) {
      if (!winListeners[type]) return;
      winListeners[type] = winListeners[type].filter((fn) => fn !== listener);
    },
    dispatchEvent(event) {
      const list = (winListeners[event.type] || []).slice();
      for (const fn of list) {
        fn.call(window, event);
      }
      return true;
    },
    dispatchHashChange(newHash) {
      window.location.hash = newHash;
      window.dispatchEvent({ type: "hashchange", newURL: newHash });
    },
    scrollTo() {},
    requestAnimationFrame(cb) {
      cb(0);
      return 0;
    },
    matchMedia() {
      return { matches: false, addEventListener() {}, removeEventListener() {} };
    }
  };

  return { document, window };
}
