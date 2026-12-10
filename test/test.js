import test from 'node:test';
import sirv from 'sirv';
import polka from 'polka';
const __dirname = import.meta.dirname;

import puppeteer from 'puppeteer';

const assets = sirv(__dirname + '/../', {
  maxAge: 1,
  immutable: true,
});

const app = polka()
app
  .use(assets)
  .listen(8080, (err) => {
    if (err) throw err;
  });

const browser = await puppeteer.launch({
  args: ['--enable-experimental-web-platform-features'],
});

const page = await browser.newPage();

await test('check test setup', async (t) => {
  await page.goto('http://localhost:8080/test/');
  t.assert.equal(await page.title(), 'ARIA tree walker Test');
});

await test('catch errors', async (t) => {
  page.on('pageerror', (exception) => {
    console.log(`Uncaught exception: "${exception}"`);
    t.assert.fail();
  });
  await page.goto('http://localhost:8080/test/');
  await page.evaluate(() => {
    document.querySelector('[aria-label="bad tree 2"]').focus();
    document.querySelector('[aria-label="bad tree 3"]').focus();
  });
  t.assert.ok(true);
});

await test('Initialization: bad trees are not initialized', async (t) => {
  let tabindex = await page.evaluate(() => {
    return document.querySelector('[aria-label="bad tree"]').getAttribute('tabindex');
  });
  t.assert.equal(tabindex, null);
});

await test('Initialization: tabindex added', async (t) => {
  let tabindex = await page.evaluate(() => {
    return document.querySelector('[data-owns]').getAttribute('tabindex');
  });
  t.assert.equal(tabindex, "0");
});


await test('Initialization: added rect elements', async (t) => {
  await page.goto('http://localhost:8080/test/');
  let svgString = await page.evaluate(() => {
    return document.querySelector('svg').innerHTML;
  });
  t.assert.equal(svgString,
    `
    <g data-owns-id="treeitem1" data-owns="treeitem3" data-label="item 1.1" aria-hidden="true"><rect x="5" y="5" width="10" height="10" data-rect="afterbegin" fill="transparent" stroke="none"></rect>
      <circle cx="10" cy="10" r="5"></circle>
    </g>
    <g data-owns-id="treeitem2" data-label="item 1.2" aria-hidden="true"><rect x="15" y="5" width="10" height="10" data-rect="afterbegin" fill="transparent" stroke="none"></rect>
      <circle cx="20" cy="10" r="5"></circle>
    </g>
    <g data-owns-id="treeitem3" data-label="item 1.1.1" aria-hidden="true"><rect x="5" y="15" width="10" height="10" data-rect="afterbegin" fill="transparent" stroke="none"></rect>
      <circle cx="10" cy="20" r="5"></circle>
    </g>
  `);
});


await test('In tree, navigating with ArrowDown and ArrowUp', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem1');

  await page.keyboard.press('ArrowUp');
  activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'root');
});


await test('In tree, navigating with ArrowDown on leaf', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown'); // item 1.1
  await page.keyboard.press('ArrowDown'); // item 1.1.1
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem3'); //item 1.1.1

  await page.keyboard.press('ArrowDown');
  activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem3'); // item 1.1.1
});

await test('In tree, navigating with ArrowRight and ArrowLeft', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowRight');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem2');

  await page.keyboard.press('ArrowLeft');
  activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem1');
});

// tab navigation

await test('In tree, navigating with Tab and Shift+Tab', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Tab');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem2');
  await page.keyboard.down('Shift');
  await page.keyboard.press('Tab');
  await page.keyboard.up('Shift');
  activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem1');
});

// TODO: mix of tab and arrow navigation

// TODO: "Cousin" navigation

// click exploration

await page.goto('http://localhost:8080/test/');
await test('In tree, navigating with clicking: click moves down', async (t) => {
  await page.click('[data-owns-id="root"]');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem1');
});
await test('In tree, navigating with clicking: tab moves across', async (t) => {
  await page.keyboard.press('Tab');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem2');
});
await test('In tree, navigating with clicking: click on leaf keeps position', async (t) => {
  await page.click('[data-owns-id="treeitem2"]');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem2');
});
await test('In tree, navigating with clicking: second click on leaf triggered data-reverse', async (t) => {
  let isReversed = await page.evaluate(() => {
    return document.activeElement.hasAttribute('data-reverse');
  });
  t.assert.ok(isReversed);
});
await test('In tree, navigating with clicking: click on leaf with data-reverse moves up', async (t) => {
  await page.click('[data-owns-id="treeitem2"]');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'root');
});
await test('In tree, navigating with clicking: reaching root in reverse clears data-reverse', async (t) => {
  let isNotReversed = await page.evaluate(() => {
    return !document.querySelector('[data-reverse]');
  });
  t.assert.ok(isNotReversed);
});

await test('In tree, navigating with clicking: abstract descendant that is not dom descendant ', async (t) => {
  // NOTE: we're on the root (after preceding test)
  // move to treeitem 1 by clicking treeitem 3
  await page.click('[data-owns-id="treeitem3"]');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem1');
  // move to treeitem 3 by clicking it again
  await page.click('[data-owns-id="treeitem3"]');
  activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem3');
});

// deep links
await page.goto('http://localhost:8080/test/');
await test('link target in tree: activation on visit', async (t) => {
  let [classname, role, tabindex, arialabel] = await page.evaluate(() => {
    const id = 'deepId'; // from html
    const target = document.querySelector('#' + id);
    target.setAttribute('tabindex', '-1');
    document.body.insertAdjacentHTML('beforeend', `<a href="#${id}">link</a>`);
    document.body.lastElementChild.click();
    return [target.getAttribute('class'), target.getAttribute('role'), target.getAttribute('tabindex'), target.getAttribute('aria-label')]
  });
  t.assert.equal(classname, 'is-highlight is-activedescendant');
  t.assert.equal(role, 'img');
  t.assert.equal(tabindex, '0');
  t.assert.equal(arialabel, 'leaf 2');
});

await test('link target in tree: tree structure after activation of target', async (t) => {
  let [rootRole, rootLabel] = await page.evaluate(() => {
    const element = document.querySelector(`[data-label="test tree 3"]`)
    return [element.getAttribute('role'), element.hasAttribute('aria-label')]
  });
  t.assert.equal(rootRole, 'none');
  t.assert.equal(rootLabel, false);

  let [parentRole, parentHidden] = await page.evaluate(() => {
    const element = document.querySelector(`[data-label="test tree 3"] [data-owns-id="treeitem1"]`)
    return [element.getAttribute('role'), element.hasAttribute('aria-hidden')]
  });
  t.assert.equal(parentRole, 'none');
  t.assert.equal(parentHidden, false);

  let [siblingRole, siblingTabindex, siblingHidden] = await page.evaluate(() => {
    const element = document.querySelector(`[data-label="test tree 3"] [data-owns-id="treeitem4"]`)
    return [element.getAttribute('role'), element.getAttribute('tabindex'), element.hasAttribute('aria-hidden')]
  });
  t.assert.equal(siblingRole, 'img');
  t.assert.equal(siblingTabindex, '0');
  t.assert.equal(siblingHidden, false);

  let [linkRole, linkTabindex, linkHidden] = await page.evaluate(() => {
    const element = document.querySelector(`[data-label="test tree 3"] [data-owns-id="treeitem3"]`)
    return [element.hasAttribute('role'), element.hasAttribute('tabindex'), element.hasAttribute('aria-hidden')]
  });
  t.assert.equal(linkRole, false);
  t.assert.equal(linkTabindex, false);
  t.assert.equal(linkHidden, false);
});

await test('link target in tree: navigation after activation of target', async (t) => {
  await page.keyboard.press('ArrowRight');
  let activedescendantId = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(activedescendantId, 'treeitem3');
});

await test('link target in tree: activation when descendant is visible moves to descendant', async (t) => {
  let [classname, role, tabindex, arialabel] = await page.evaluate(() => {
    const id = 'midId'; // from html
    document.querySelector(`#${id}`).setAttribute('tabindex', '-1');
    document.body.insertAdjacentHTML('beforeend', `<a href="#${id}">link</a>`);
    document.body.lastElementChild.click();
    const target = document.querySelector('#deepId'); //NOTE: visible descendant (cf. above)
    return [target.getAttribute('class'), target.getAttribute('role'), target.getAttribute('tabindex'), target.getAttribute('aria-label')]
  });
  t.assert.equal(classname, 'is-highlight is-activedescendant');
  t.assert.equal(role, 'img');
  t.assert.equal(tabindex, '0');
  t.assert.equal(arialabel, 'leaf 2');
});

await test('links: activating  with ENTER', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await page.waitForNavigation({ waitUntil: 'load' });
  const location = await page.evaluate(() => document.location.toString());
  t.assert.equal(location, 'https://example.com/');
});

await test('highlighting: tree', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  let classnameTree = await page.evaluate(() => document.querySelector('[data-label="test tree 1"]').getAttribute('class'));
  t.assert.equal(classnameTree, 'is-highlight is-activedescendant');
  let classnameTreeitem = await page.evaluate(() => document.querySelector('[data-label="test tree 1"] [data-owns-id="treeitem1"]').getAttribute('class'));
  t.assert.equal(classnameTreeitem, 'is-highlight');
  let ariahiddenTreeitem = await page.evaluate(() => document.querySelector('[data-label="test tree 1"] [data-owns-id="treeitem1"]').getAttribute('aria-hidden')); //NOTE: this is (now) simply checking that the HTML source (which should start with aria-hidden) has not been changed at this stage
  t.assert.equal(ariahiddenTreeitem, 'true');
  await page.keyboard.press('ArrowDown');
  classnameTree = await page.evaluate(() => document.querySelector('[data-label="test tree 1"]').getAttribute('class'));
  classnameTreeitem = await page.evaluate(() => document.querySelector('[data-label="test tree 1"] [data-owns-id="treeitem1"]').getAttribute('class'))
  t.assert.equal(classnameTree, '');
  t.assert.equal(classnameTreeitem, 'is-highlight is-activedescendant');
  ariahiddenTreeitem = await page.evaluate(() => document.querySelector('[data-label="test tree 1"] [data-owns-id="treeitem1"]').hasAttribute('aria-hidden'));
  t.assert.equal(ariahiddenTreeitem, false);
  await page.keyboard.press('ArrowUp');
  ariahiddenTreeitem = await page.evaluate(() => document.querySelector('[data-label="test tree 1"] [data-owns-id="treeitem1"]').getAttribute('aria-hidden'));
  t.assert.equal(ariahiddenTreeitem, 'true');
});

await test('highlighting: subtreeitem not descendant', async (t) => {
  await page.goto('http://localhost:8080/test/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  const classname = await page.evaluate(() => document.querySelector('[data-owns-id="root"] [data-owns-id="treeitem3"]').getAttribute('class'));
  t.assert.equal(classname, 'is-highlight');
});

await test('Enabled node gets special rect at end', async (t) => {
  // NOTE: activeElement == treeitem1
  let beforeEndRect = await page.evaluate(() => {
    return document.querySelector('[data-owns-id="treeitem1"]').lastElementChild.getAttribute('data-rect');
  });
  t.assert.equal(beforeEndRect, 'beforeend');
});

await test('Disabled node loses special rect at end', async (t) => {
  // NOTE: activeElement == treeitem1
  await page.keyboard.press('ArrowUp');
  // NOTE: activeElement == root
  let beforeEndRect = await page.evaluate(() => {
    return document.querySelector('[data-owns-id="treeitem1"]').lastElementChild.getAttribute('data-rect');
  });
  t.assert.equal(beforeEndRect, undefined);
});



await test('abort (remove) navigator', async (t) => {
  await page.goto('http://localhost:8080/test/abortSignal.html');
  await page.keyboard.press('Tab');
  // navigate
  await page.keyboard.press('ArrowDown');
  const treeActivedescendantProp = await page.evaluate(() => {
    return document.activeElement.getAttribute('data-owns-id');
  });
  t.assert.equal(treeActivedescendantProp, 'treeitem1');
  // abort navigator
  await page.evaluate(() => window.controller.abort());
  // attempt navigation
  await page.keyboard.press('ArrowUp');
  // note failure to navigate
  const treeActivedescendantProp2 = await page.evaluate(() => {
    return document.querySelector('[data-owns-id="root"]').getAttribute('role');
  });
  t.assert.equal(treeActivedescendantProp2, 'none');
});

await test('teardown', async (t) => {
  await page.close();
  await browser.close();
  await app.server.close();
});
