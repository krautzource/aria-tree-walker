import { attachNavigator } from '../lib/navigator.js';

document.querySelectorAll('[role="img"]').forEach(attachNavigator);

// additional demos
const speechObserver = new MutationObserver(function (mutationRecordArray) {
    if (mutationRecordArray.length < 1) return;
    const activeTree = mutationRecordArray[mutationRecordArray.length-1].target;
    const activeDescendant = activeTree.querySelector('.is-activedescendant') || activeTree;
    if (!activeDescendant || activeDescendant !== document.activeElement) {
        window.speechSynthesis.cancel();
        return;
    }
    if (!activeDescendant.getAttribute('aria-label')) return;
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    let ssu = new SpeechSynthesisUtterance(activeDescendant.getAttribute('aria-label'));
    window.speechSynthesis.speak(ssu);
});
const speechConnect = () => document.querySelectorAll('[role="img"]').forEach(node => speechObserver.observe(node, { subtree: true, attributeFilter: ['class'] }));

document.getElementById('speechSynth').addEventListener('click', () => {
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    if (document.getElementById('speechSynth').checked) {
        speechConnect();
        return;
    }
    speechObserver.disconnect();
})

const subtitle = document.createElement('div');
subtitle.setAttribute('aria-hidden', 'true');
subtitle.setAttribute('style', 'position: fixed; bottom:0; left: 0; background-color: black; color: white; max-width: 100%');
document.body.appendChild(subtitle);

const subtitleObserver = new MutationObserver(function (mutationRecordArray) {
    if (mutationRecordArray.length < 1) return;
    const activeTree = mutationRecordArray[mutationRecordArray.length-1].target;
    const activeDescendant = activeTree.querySelector('.is-activedescendant') || activeTree;
    if (!activeDescendant || activeDescendant !== document.activeElement || !activeDescendant.getAttribute('aria-label')) {
        subtitle.innerHTML = '';
        return;
    }
    subtitle.innerHTML = activeDescendant.getAttribute('aria-label');
    // const activeTree = activeDescendant.closest('[data-treewalker]');
    // const rect = activeTree.getBoundingClientRect();
    // subtitle.style.bottom = (window.innerHeight - rect.bottom - subtitle.scrollHeight)+'px';
    // subtitle.style.left = rect.left+'px';
    // subtitle.style.width = rect.width+'px';
    // console.log(rect)
});

const subtitleConnect = () => document.querySelectorAll('[role="img"]').forEach(node => subtitleObserver.observe(node, { subtree: true, attributeFilter: ['class'] }));

document.getElementById('subtitle').addEventListener('click', () => {
    document.getElementById('subtitle').checked ? subtitleConnect() : subtitleObserver.disconnect();
})

document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== 'visible') window.speechSynthesis.cancel();
})
