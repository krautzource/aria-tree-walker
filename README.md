# aria-tree-walker

A lightweight walker for exploring image-like content with tree-like labeling using ARIA techniques.

Reads an abstract tree structure off a DOM subtree and provides a breadth-first tree walker.

Tested with Orca, NVDA, JAWS, Narrator, VoiceOver (MacOS), VoiceOver (iOS, iPadOS) and Talkback.

## Integration

```js
import { attachNavigator } from './dist/aria-tree-walker.js';

const myNode = document.querySelector('...');
attachNavigator(myNode);
```

The navigator extracts an abstract tree based on suitably prepared `data-owns` and `data-owns-id` attributes, expecting labels as `data-label` on such nodes. Navigation follows the abstract tree. 

The active tree node will get a class of `is-activedescendant` for (visual) styling purposes while nodes in its subtree will get a class of `is-highlight` (for when DOM and abstract tree diverge); in SVG, additional `rect` elements will be added on the fly when possible.

## Content expectations

Some rough expectations (see tests and documentation for examples):

- The DOM node has `role="img"` and its subtree is structured accordingly.
- The DOM node should have an `aria-label` identical to its `data-label`.
- The DOM node's subtree uses `data-owns` and `data-owns-id` attributes to identify the abstract tree structure (which becomes explorable).
- The `data-owns` attribute contains a space-separated list of identifiers, where each identifier matches the value of the `data-owns-id` attribute on a unique descendant node of the initial node. 
- This abstract tree structure forms a tree (e.g. no circular references).
- Exploration moves breadth-first along this abstract tree.
- Each node has a `data-label` attribute that will be used to populate `aria-label`.
- Non-interactive content should use generic or group elements.
- Interactive elements must be part of the (data-owns) tree structure.
  - links (i.e. `<a href="...">`) are supported out of the box.
  - other interactive elements should be marked with `data-interactive`.

The abstract tree and the DOM tree do not have to match but things might go wrong when they deviate too much. E.g. if a node's sibling (or sibling descendant) precedes the node in the DOM, then tabbbing will be confusing.

Deep links can be supported if the integration handles focusability of the target; avoid leaving non-interactive elements permanently focusable - otherwise Presentational Roles Conflict Resolution can interfere.

Avoid complex subtrees inside links (or interactives). Exploring such subtrees in interactives will only work for keyboard navigation.

## User Interaction

**Keyboard exploration.** Upon focus (e.g., tabbing to to an element with attached walker), the node will be highlighted and become explorable using the arrow keys. If you're using a desktop screenreader, use browse mode until you encounter the node, then switch out of virtual/browse mode to explore with arrow keys.

**Click exploration.** On mobile screenreaders (i.e., VoiceOver on iOS/iPadOS and Talkback on Android), exploring works by click events. On click, the first descendant of the closest (to the event target) active node will become active. When a leaf (of the abstract tree) is reached, a second click on it triggers **reversed exploration**: clicking will then move 
up the chain of ancestors and, upon reaching the root, switch back out of reversed exploration.


Authors must ensure that these features are discoverable, e.g., via your accessibility feature documentation, via an explainer in the content/UI, via specific indicators on the element (or an additional container).

## Notes on ARIA semantics

Since there is no pre-existing established pattern, we have tested a wide variety of role combinations to get to a robust user experience for screenreader users. Previous versions have used `tree` patterns.

As of v4, enabled nodes get `role=img` while disabled nodes get `role=none`.

Content with links (and other interactives) will trigger some accessibility checkers. While nested interactives are generally may cause problems to users, it is the best compromise we have found so far.

We continue to revisit this choice and integration should avoid depending on specific roles.

## Examples

See `./docs` for examples using simple diagrams, chemical diagrams, and (server-side) equation rendering with MathJax.

## History and prior art

An initial prototype was developed during the AIM workshop [Web accessibility of mathematics](https://aimath.org/pastworkshops/webmath.html). Much of the code was (and still is) based on prior work in [MathJax](https://github.com/mathjax/MathJax), [speech rule engine](https://github.com/zorkow/speech-rule-engine/issues), and [ChromeVox](http://www.chromevox.com/) (part of [Chromium](https://www.chromium.org/)). That prototype was further developed into [MathJax SRE Walker](https://github.com/krautzource/mathjax-sre-walker), a lightweight walker for server-side generated mathjax rendering.

From there, the walker evolved from SRE-specific markup to a general purpose aria(-owns) tree walker. At that point, it was forked to this repository and continued as aria-tree-walker. The goal is to support any such tree (e.g., complex diagrammatic content) and to gradually improve the user experience.

## Thanks

Besides the [contributors](./AUTHORS.txt), the following organizations have helped in the development of this library:

[![American Institute of Mathematics](https://aimath.org/wp-content/uploads/cropped-mh85-logo1.jpg)](https://aimath.org/)

[![American Mathematical Society](https://www.ams.org/images/content/logo.png)](https://www.ams.org)
