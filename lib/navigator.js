import { extractAbstractTree } from './abstractTree.js';

/**
 * Attaches a navigator to the DOM node.
 * @param {HTMLElement} node - The target node.
 * @param {AbortSignal} [abortControllerSignal] - An (optional) signal from an AbortController.
 */
export function attachNavigator(node, abortControllerSignal) {
  if (!node.hasAttribute('data-owns')) return console.warn('aria-tree-walker: no data-owns attribute on:', node);
  new navigator(node, abortControllerSignal);
  node.setAttribute('tabindex', '0');
}

class navigator {
  constructor(node, abortControllerSignal) {
    this.node = node;
    this.tree = extractAbstractTree(node);
    const options = {};
    if (abortControllerSignal instanceof AbortSignal) options.signal = abortControllerSignal;
    this.node.querySelectorAll('[data-owns-id]').forEach(this.addRect); // "background" rects for highlighting
    this.node.querySelectorAll('[id]').forEach(node => node.setAttribute('tabindex', '-1')); // link targets must be focusable
    this.node.querySelectorAll('a[href]').forEach(node => node.setAttribute('data-interactive', '')); // helper attribute to "ignore" interactive elements
    this.node.addEventListener('keydown', this.byKey.bind(this), options);
    this.node.addEventListener('focusin', this.byFocus.bind(this), options);
    this.node.addEventListener('click', this.byClick.bind(this), options);
  }

  /**
   * Respond to keyboard navigation
   * @param {Event} event 
   * @returns 
   */
  byKey(event) {
    if (![37, 38, 39, 40].includes(event.keyCode)) {
      return;
    }
    event.preventDefault();
    this.highlight(false);
    switch (event.keyCode) {
      case 37: //left
        this.tree.left();
        break;
      case 38: //up
        this.moveUp();
        break;
      case 39: //right
        this.tree.right();
        break;
      case 40: //down
        this.moveDown();
        break;
      default:
        break;
    }
    this.highlight(true);
    this.tree.active.domnode.focus();
  }

  /**
   * Respond to focus moves by enabling the target or its first visible descendant
   * @param {Event} event - focus event
   * @returns 
   */
  byFocus(event) {
    const target = event.target;
    if (target.tagName.toLowerCase() === 'svg' && target.getAttribute('tabindex') !== '0') return; // HACK: chrome workaround for https://issues.chromium.org/issues/41150362
    const node = target.closest('[data-owns-id]') || this.node; // NOTE: root as fallback
    this.highlight(false);
    const name = node.getAttribute('data-owns-id');
    const abstractNode = this.tree.findByName(this.tree.root, name);
    const visibleDescendant = this.tree.search(abstractNode, node => node.visible);//NOTE: might be abstractNode
    if (!visibleDescendant) {// neither abstractNode nor anything below it is visible, i.e. an ancestor of abstractNode is visible. So we enable abstractNode.
      // enable the tree from abstractNode upwards
      abstractNode.parent.children.forEach(this.enableNode.bind(this));
      let ancestor = abstractNode.parent;
      while (ancestor) {
        // enable the ancestor level but not the ancestor
        ancestor.parent?.children.forEach(this.enableNode.bind(this));
        this.disableNode(ancestor);
        ancestor = ancestor.parent;
      }
    }
    this.tree.active = visibleDescendant || abstractNode;
    this.highlight(true);
  }

  /**
   * Move on click event
   * @param {Event} event - click event
   * @returns 
   */
  byClick(event) {
    const closestTreeNode = event.target.closest('[data-owns-id]');
    const abstractNode = this.tree.findByName(this.tree.root, closestTreeNode.getAttribute('data-owns-id'));
    // find possible visible ancestor
    let ancestor = abstractNode;
    while (ancestor && !ancestor.visible) {
      ancestor = ancestor.parent;
    };
    if (!ancestor) return; // seems safer than activating closestTreeNode (or some other node)
    const activeAncestor = ancestor.domnode;
    activeAncestor.focus();
    this.highlight(false);
    const isReversed = this.tree.search(ancestor, descendant => descendant.domnode.hasAttribute('data-reverse'))
    if (isReversed) {
      this.moveUp();
      if (this.tree.active === this.tree.root) // reset when reaching root
        this.node
          .querySelectorAll('[data-reverse]') //NOTE: querySelector is ok here since we are at the root
          .forEach((node) => node.removeAttribute('data-reverse'));
    }
    else {
      this.moveDown();
      // start reversing when moveDown() is a no-op, i.e. we're already on a leaf
      if (activeAncestor === this.tree.active.domnode) activeAncestor.setAttribute('data-reverse', '');
    }
    this.highlight(true);
    this.tree.active.domnode.focus();
  }

  /**
   * Enables the DOM node of an abstractNode (e.g. adds label and role)
   * @param {abstractNode} abstractNode 
   * @returns 
   */
  enableNode(abstractNode) {
    abstractNode.visible = true;
    const node = abstractNode.domnode;
    if (node.hasAttribute('data-interactive')) return;
    node.setAttribute('tabindex', '0');
    node.removeAttribute('aria-hidden');
    node.setAttribute('aria-label', node.getAttribute('data-label'));
    if (node.getAttribute('data-braillelabel')) node.setAttribute('aria-braillelabel', node.getAttribute('data-braillelabel'));
    node.setAttribute('role', 'img');
    this.addRect(node, 'beforeend');
  }

  /**
   * Disables the DOM node of an abstractNode (e.g. removes label and role)
   * @param {abstractNode} abstractNode 
   * @returns 
   */
  disableNode(abstractNode, needsAriaHidden = false) {
    abstractNode.visible = false;
    const node = abstractNode.domnode;
    if (node.hasAttribute('data-interactive')) return;
    node.setAttribute('role', 'none');
    node.removeAttribute('aria-label');
    node.removeAttribute('aria-braillelabel');
    node.removeAttribute('tabindex');
    if (node.hasAttribute('id')) node.setAttribute('tabindex', '-1'); // ensures focus-in event triggers
    needsAriaHidden ? node.setAttribute('aria-hidden', 'true') : node.removeAttribute('aria-hidden');
    node.querySelector('rect[data-rect="beforeend"]')?.remove();
  }

  moveDown() {
    if (!this.tree.active.children.length) return;
    this.disableNode(this.tree.active, false); // NOTE: could be removed and enableFocusedNode() would still do it
    this.tree.active.children.forEach(this.enableNode.bind(this));
    this.tree.down();
  }

  moveUp() {
    this.tree.up();
    this.enableNode(this.tree.active);
    this.tree.active.children.forEach(child => this.disableNode(child, true)); // NOTE: could be removed and enableFocusedNode() would still do it
  }

  /**
   * Recursively toggle .is-highlight
   * @param {Boolean} boolean 
   * @param {AbstractNode} abstractNode 
   * @returns 
   */
  highlightSubtree(boolean, abstractNode) {
    abstractNode.domnode.classList.toggle('is-highlight', boolean);
    abstractNode.children.forEach(this.highlightSubtree.bind(this, boolean));
  }

  /**
   * Toggle highlighting
   * @param {Boolean} boolean 
   */
  highlight(boolean) {
    this.highlightSubtree(boolean, this.tree.active);
    this.tree.active.domnode.classList.toggle('is-activedescendant', boolean);
  }

  /**
  * Adds rect elements to g elements to increase surface area (for styling and click capture)
  * @param {HTMLElement} node
  * @param {String} position - insertion point
  * @returns 
  */
  addRect(node, position) {
    if (position !== 'beforeend') position = 'afterbegin'; //HACK: constructor calls addRect in forEach, thus `position` will be the index there.
    if (node.tagName !== 'g') return;
    const bbox = node.getBBox();
    node.insertAdjacentHTML(
      position,
      `<rect x="${bbox.x}" y="${bbox.y}" width="${bbox.width}" height="${bbox.height}" data-rect="${position}" fill="transparent" stroke="none"/>`
    );
  }
}
