# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [4.0.0-alpha.2](https://github.com/krautzource/aria-tree-walker/compare/v4.0.0-alpha.1...v4.0.0-alpha.2) (2026-12-11)

### ⚠ BREAKING CHANGES

* Removes bundle and makes navigator.js
  the package entry point.

### Features

* remove bundling ([1097c79](https://github.com/krautzource/aria-tree-walker/commit/1097c79959fcf2b40e567dd9a80f18ad47ef866e)), closes [#73](https://github.com/krautzource/aria-tree-walker/issues/73)

### Bug Fixes

* **navigator.js:** do not set negative tabindex on IDs ([fca1cf4](https://github.com/krautzource/aria-tree-walker/commit/fca1cf42014bf8639d7894161fb6c4e0d3b4dc36)), closes [#72](https://github.com/krautzource/aria-tree-walker/issues/72)
* **navigator.js:** remove "beforeend" rects ([9a93ed6](https://github.com/krautzource/aria-tree-walker/commit/9a93ed643029cbad965b19762851ca0c6a66bbcc)), closes [#67](https://github.com/krautzource/aria-tree-walker/issues/67)
* only add tabindex when root node is viable ([ac6e4c3](https://github.com/krautzource/aria-tree-walker/commit/ac6e4c3e3e3cc813196db3ed672938996e278431)), closes [#71](https://github.com/krautzource/aria-tree-walker/issues/71)

## [4.0.0-alpha.1](https://github.com/krautzource/aria-tree-walker/compare/v4.0.0-alpha.0...v4.0.0-alpha.1) (2026-12-07)

## [4.0.0-alpha.0](https://github.com/krautzource/aria-tree-walker/compare/v3.4.0...v4.0.0-alpha.0) (2026-12-07)

### ⚠ BREAKING CHANGES

* Faux links (via data-href) no longer supported.
* initial rewrite towards mobile AT support
* Removes CJS and IIFE builds and renames ESM build to .js

### Features

* initial rewrite towards mobile AT support ([e62f4c8](https://github.com/krautzource/aria-tree-walker/commit/e62f4c868a7426af5d8dcefb47ca7989e4f62afd)), references [#44](https://github.com/krautzource/aria-tree-walker/issues/44)
* **navigator:** click event handler ([3864412](https://github.com/krautzource/aria-tree-walker/commit/386441243546e6d927318ae28b53ec84a1e75518)), references [#44](https://github.com/krautzource/aria-tree-walker/issues/44)
* **navigator:** for SVGs, improve click area ([46d4753](https://github.com/krautzource/aria-tree-walker/commit/46d4753708b1b82a0c66028df7bebd2b48b2fdc9)), references [#44](https://github.com/krautzource/aria-tree-walker/issues/44)
* remove cjs and iife build; rename esm build to .js ([6d0875d](https://github.com/krautzource/aria-tree-walker/commit/6d0875d420b8cf5260463bb54f2ce2410444ca85))
* remove custom link handling ([12243f1](https://github.com/krautzource/aria-tree-walker/commit/12243f1d9022362cb5764f29566840299fbdba4a)), closes [#57](https://github.com/krautzource/aria-tree-walker/issues/57)

### Bug Fixes

* **navigator.js:** add click-capturing rect at end of enabled nodes ([acb0212](https://github.com/krautzource/aria-tree-walker/commit/acb02127f983037e8e4babc33316ce6cc332d856)), references [#44](https://github.com/krautzource/aria-tree-walker/issues/44)
* **navigator.js:** byFocus when abstractTree and DOM do not match ([4205575](https://github.com/krautzource/aria-tree-walker/commit/4205575b33751fe064a7cf69aeca3ea43360d77d)), references [#58](https://github.com/krautzource/aria-tree-walker/issues/58)
* **navigator.js:** byFocus when descendant is visible ([d311605](https://github.com/krautzource/aria-tree-walker/commit/d311605618b3542b5d890ae4e496d89ee5f328ea)), references [#62](https://github.com/krautzource/aria-tree-walker/issues/62)
* **navigator.js:** chrome bug workaround with ID ([e2712eb](https://github.com/krautzource/aria-tree-walker/commit/e2712ebc64866588948a75e77f0adca664a70e3b)), references [#62](https://github.com/krautzource/aria-tree-walker/issues/62)
* **navigator.js:** moveDown() on leaf ([20853f9](https://github.com/krautzource/aria-tree-walker/commit/20853f994c59727611bb95d4a69f0dd1ebbe568f)), references [#62](https://github.com/krautzource/aria-tree-walker/issues/62)
* **navigator.js:** on click, move along abstract tree ([336625a](https://github.com/krautzource/aria-tree-walker/commit/336625abada8ccdbaf4794ad8bc8cd3f02844c1c)), references [#44](https://github.com/krautzource/aria-tree-walker/issues/44)
* **navigator.js:** workaround chrome focus bug ([dbe0345](https://github.com/krautzource/aria-tree-walker/commit/dbe0345f689a266ab0945ea10d96fc26d8bc2c4f)), references [#44](https://github.com/krautzource/aria-tree-walker/issues/44)
* **navigator:** ensure link targets are focusable ([61d0392](https://github.com/krautzource/aria-tree-walker/commit/61d03920e37f44b20f0fe89122670b10529ae296)), closes [#58](https://github.com/krautzource/aria-tree-walker/issues/58)
* **package:** update dependencies ([2f6cab1](https://github.com/krautzource/aria-tree-walker/commit/2f6cab1cb4aa9ef46493e07041f05a674fb97408))
* remove dist/aria-tree-walker.esm.js ([3e59066](https://github.com/krautzource/aria-tree-walker/commit/3e59066b323b4d6feaa3373215cf65cf185b03b3))
* tree state after byFocus() ([83e97f0](https://github.com/krautzource/aria-tree-walker/commit/83e97f0586e67d8c03c4e31cfebfb27e3c75a0ee)), references [#62](https://github.com/krautzource/aria-tree-walker/issues/62)
* update type declarations ([bdab7f6](https://github.com/krautzource/aria-tree-walker/commit/bdab7f68db5f7d87092ef9f64447870e7465e8e7)), references [#62](https://github.com/krautzource/aria-tree-walker/issues/62)

## [3.4.0](https://github.com/krautzource/aria-tree-walker/compare/v3.3.0...v3.4.0) (2022-01-14)


### Features

* dynamically add aria-hidden ([4e5ca41](https://github.com/krautzource/aria-tree-walker/commit/4e5ca41ffcd08f9dfb21e5b1dc8f02eabf987f5a)), closes [#49](https://github.com/krautzource/aria-tree-walker/issues/49)
* **navigator.js:** support optional abortSignal ([af3769c](https://github.com/krautzource/aria-tree-walker/commit/af3769c5c2390de6bdc708ddc70ab64e3391338b)), closes [#41](https://github.com/krautzource/aria-tree-walker/issues/41)


### Bug Fixes

* **package:** add files property ([547189d](https://github.com/krautzource/aria-tree-walker/commit/547189d05ba184dc18dcf2265f72b3db17409442)), closes [#47](https://github.com/krautzource/aria-tree-walker/issues/47)

## [3.3.0](https://github.com/krautzource/aria-tree-walker/compare/v3.2.1...v3.3.0) (2021-06-23)


### Features

* **abstractTree:** support non-anchor links ([24a6321](https://github.com/krautzource/aria-tree-walker/commit/24a6321d18edadc32a295c3782837f999f0559ff)), closes [#665](https://github.com/krautzource/aria-tree-walker/issues/665)

### [3.2.1](https://github.com/krautzource/aria-tree-walker/compare/v3.2.0...v3.2.1) (2021-06-22)


### Bug Fixes

* clear data-activedescendant on highlight(false) ([a27c707](https://github.com/krautzource/aria-tree-walker/commit/a27c707d1f37b9292999310502853670b1cee338)), closes [#43](https://github.com/krautzource/aria-tree-walker/issues/43)

## [3.2.0](https://github.com/krautzource/aria-tree-walker/compare/v3.1.2...v3.2.0) (2021-06-14)


### Features

* track activedescendant in property ([266612c](https://github.com/krautzource/aria-tree-walker/commit/266612c596bcb2bb72c46edf38f70e6f02fefe32)), closes [#42](https://github.com/krautzource/aria-tree-walker/issues/42)

### [3.1.2](https://github.com/krautzource/aria-tree-walker/compare/v3.1.1...v3.1.2) (2021-05-31)

### [3.1.1](https://github.com/krautzource/aria-tree-walker/compare/v3.1.0...v3.1.1) (2021-04-16)


### Bug Fixes

* tolerate bad markup ([9377701](https://github.com/krautzource/aria-tree-walker/commit/9377701742014a5eb4e97fb0fda7bca9b5f09573)), closes [#36](https://github.com/krautzource/aria-tree-walker/issues/36)

## [3.1.0](https://github.com/krautzource/aria-tree-walker/compare/v3.0.1...v3.1.0) (2021-04-12)


### Features

* **navigator:** add subtree highlighting ([bb83ad2](https://github.com/krautzource/aria-tree-walker/commit/bb83ad2b254e17312c4c11010ebf8b648499184d)), closes [#21](https://github.com/krautzource/aria-tree-walker/issues/21)

### [3.0.1](https://github.com/krautzource/aria-tree-walker/compare/v3.0.0...v3.0.1) (2021-03-31)


### Bug Fixes

* **abstractTree:** querySelect from treebase ([90128a8](https://github.com/krautzource/aria-tree-walker/commit/90128a87fec1c6a0615ce012ead7285d8d953043)), closes [#33](https://github.com/krautzource/aria-tree-walker/issues/33)

## [3.0.0](https://github.com/krautzource/aria-tree-walker/compare/v2.0.0...v3.0.0) (2021-03-21)


### ⚠ BREAKING CHANGES

* No longer supports aria-owns+id attributes for tree structure and switches focus management to roving tabindex.

* !feat: Revise data structure and focus management. ([da1f0b6](https://github.com/krautzource/aria-tree-walker/commit/da1f0b6723b78ae731603b773a628255a6066738)), closes [#25](https://github.com/krautzource/aria-tree-walker/issues/25)

## [2.0.0](https://github.com/krautzource/aria-tree-walker/compare/v1.0.0...v2.0.0) (2021-02-27)


### ⚠ BREAKING CHANGES

* package name now scoped.
* remove ./dist
* navigator, attachNavigator now expect (just) DOM node.

### Features

* revise distribution ([b7e763b](https://github.com/krautzource/aria-tree-walker/commit/b7e763b225e584dd620c09829aa6b1758aac4580)), closes [#11](https://github.com/krautzource/aria-tree-walker/issues/11)
* **attachNavigator:** add tabindex ([be28a52](https://github.com/krautzource/aria-tree-walker/commit/be28a52b3756afc9c4afb337da1f606374a27700)), closes [#24](https://github.com/krautzource/aria-tree-walker/issues/24)
* add basic test setup ([c83ad05](https://github.com/krautzource/aria-tree-walker/commit/c83ad05384185f5456bea4c628a1fa63f1c930a7)), closes [#8](https://github.com/krautzource/aria-tree-walker/issues/8)
* remove ./dist ([54d5384](https://github.com/krautzource/aria-tree-walker/commit/54d5384dedd8bfaa1a3e6503587dc6ac56fbc759)), closes [#9](https://github.com/krautzource/aria-tree-walker/issues/9)
* revise module structure and base API ([d0fd65e](https://github.com/krautzource/aria-tree-walker/commit/d0fd65ef4c35b387f2bedb06fec1b7875f6b1f38)), closes [#5](https://github.com/krautzource/aria-tree-walker/issues/5)
* support anchors ([85f4d75](https://github.com/krautzource/aria-tree-walker/commit/85f4d7526c738d7247a66afa39cd5e8d918a3153)), closes [#22](https://github.com/krautzource/aria-tree-walker/issues/22)


### Bug Fixes

* handle (some) bad trees ([1ab937e](https://github.com/krautzource/aria-tree-walker/commit/1ab937ecd5309e704e848d2f0cdda8bbd989bfd2)), closes [#18](https://github.com/krautzource/aria-tree-walker/issues/18)
* **generateDocs:** update wording ([5653260](https://github.com/krautzource/aria-tree-walker/commit/565326055b50c54dde51f0c6552ac8e0837fba73)), closes [#7](https://github.com/krautzource/aria-tree-walker/issues/7)


* feat!(package.json): add scope to name ([c36f966](https://github.com/krautzource/aria-tree-walker/commit/c36f9666f5f658f22d2797f534035b8ca4aa063d)), closes [#11](https://github.com/krautzource/aria-tree-walker/issues/11)

## 1.0.0 (2020-06-01)


### Features

* add standard-version ([3bb53e6](https://github.com/krautzource/aria-tree-walker/commit/3bb53e6cf5dfdb507a83567801721f50a0ee9aa9)), closes [#6](https://github.com/krautzource/aria-tree-walker/issues/6)
* complete the fork ([0a07c13](https://github.com/krautzource/aria-tree-walker/commit/0a07c136f8184da6a07a9704420355d3ead6baeb)), closes [#1](https://github.com/krautzource/aria-tree-walker/issues/1) [#2](https://github.com/krautzource/aria-tree-walker/issues/2)
* migrate krautzource/mathjax-sre-walker ([0736106](https://github.com/krautzource/aria-tree-walker/commit/073610638fd5273eca007a6cdcaf812709944432))


### Bug Fixes

* **docs:** fix aspirin highlighting ([f13ac5b](https://github.com/krautzource/aria-tree-walker/commit/f13ac5be86491b5bf3770ab8be7c7b4f7d4ece9d)), closes [#4](https://github.com/krautzource/aria-tree-walker/issues/4)
