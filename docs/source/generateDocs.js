import { writeFileSync, readFileSync } from 'fs';
import { join } from 'path';
const __dirname = import.meta.dirname;

writeFileSync(
  join(__dirname, '..', 'index.html'),
  `<!DOCTYPE html>
<html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="ie=edge">
      <title>ARIA Tree walker</title>
      <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>A lightweight walker for tree-like structures</h1>
    <p>For screenreader users, NVDA, JAWS, Orca, VoiceOver and Narrator should work.</p>
    <p><strong>Try this</strong>: focus a diagram (click on it or tab to it), then use the arrow keys. If you're using a screenreader, use browse mode until you encounter a diagram, then switch out of virtual/browse mode to explore with arrow keys. Depending on the screenreader you may have to move the focus to the diagram.</p>
    <p>If you are <strong>not</strong> a screenreader user, use the options below to get similar results.</p>
    <fieldset>
      <legend>Options for non-screenreader user</legend>
      <div>
        <input type="checkbox" id="speechSynth" name="speechSynth">
        <label for="speechSynth">Speech Synthesis</label>
      </div>
      <div>
        <input type="checkbox" id="subtitle" name="enableSubtitle">
        <label for="subtitle">Subtitles</label>
      </div>
    </fieldset>
  
    <h2>A simple diagram</h2>
    <p>The method works for many types of diagrams such as the following simple diagram of a house.</p>
    <figure class="house">
    ${readFileSync(__dirname + '/image.svg')}
      <figcaption>SVG modified from <a href="https://commons.wikimedia.org/wiki/File:House.svg">barretr (Open Clip Art Library) [CC0], via Wikimedia Commons</a>.</figcaption>
    </figure>
  
    <h2>A chemical diagram</h2>
    <p>A more complex example are diagrams rich of structural information such as the following chemical diagram.</p>
    <figure class="aspirin">
    ${readFileSync(__dirname + '/Aspirin-skeletal.svg')}
      <figcaption>SVG modified from <a href="https://commons.wikimedia.org/wiki/File:Aspirin-skeletal.svg">Originally User:Benjah-bmm27 [Public domain], via Wikimedia Commons</a> with annotations courtesy of <a href="https://progressiveaccess.com/">Progressive Access</a>.</figcaption>
    </figure>

    <h2>A diagram created with D3.js</h2>
    <p>Another typical use case are diagrams created with D3 such as the simple (pre-rendered) tree diagram below. Of course it is also possible to <a href="./d3/">do this client-side</a>.</p>
    <svg id="d3" role="img" aria-label="A simple tree diagram about encyclopedia structure" data-label="A simple tree diagram about encyclopedia structure" aria-description="Focus to navigate with arrow keys." data-owns-id="d3" data-owns="encyclopedia" width="300" height="300"><g transform="translate(-40,40)"><path class="link" d="M128.57142857142856,100C128.57142857142856,0 171.42857142857142,100 171.42857142857142,0"></path><path class="link" d="M214.28571428571428,100C214.28571428571428,0 171.42857142857142,100 171.42857142857142,0"></path><path class="link" d="M85.71428571428571,200C85.71428571428571,100 128.57142857142856,200 128.57142857142856,100"></path><path class="link" d="M171.42857142857142,200C171.42857142857142,100 128.57142857142856,200 128.57142857142856,100"></path><g data-owns-id="encyclopedia" data-label="encyclopedia" data-owns="culture science" transform="translate(171.42857142857142,0)"><circle r="2.5"></circle><text aria-hidden="true" dy="-1em" x="36" style="text-anchor: end;">encyclopedia</text></g><g data-owns-id="culture" data-label="culture" data-owns="art craft" transform="translate(128.57142857142856,100)"><circle r="2.5"></circle><text aria-hidden="true" dy="-1em" x="21" style="text-anchor: end;">culture</text></g><g data-owns-id="science" data-label="science" transform="translate(214.28571428571428,100)"><circle r="2.5"></circle><text dy="0.3em" x="8" style="text-anchor: start;">science</text></g><g data-owns-id="art" data-label="art" transform="translate(85.71428571428571,200)"><circle r="2.5"></circle><text aria-hidden="true" dy="0.3em" x="8" style="text-anchor: start;">art</text></g><g data-owns-id="craft" data-label="craft" transform="translate(171.42857142857142,200)"><circle r="2.5"></circle><text aria-hidden="true" dy="0.3em" x="8" style="text-anchor: start;">craft</text></g></g></svg>

    <h2>Musical score</h2>
    <p>This technique can also be applied to other structured content such as musical scores, see this <a href="./music/">simple example score</a>.</p>

    <h2>An equation in SVG</h2>
    <p>Another typical use case is equational content such as the following SVG describing the solution to the quadratic equation, created with <a href="https://www.mathjax.org">MathJax</a> and <a href="https://github.com/zorkow/speech-rule-engine/">Speech Rule Engine</a> (with additional post-processing, see the doc sources here).</p>
    ${readFileSync(__dirname + '/equation.html')}

    <h2>A tikz diagram</h2>
    <p>It is also possible to leverage tikz for this purpose, combining special macros with dvisvgm. The following is a simple tree diagram; you can find the TeX source in the repository's docs folder.</p>
    ${readFileSync(__dirname + '/../tikz/tree.svg').toString().replace('<![CDATA[', '').replace(']]>', '').replace('<?xml version=\'1.0\' encoding=\'UTF-8\'?>', '')}
    <script type="module" src="example.js"></script>
    <script>
    </script>
  </body>
</html>
`
);
