/* Draws the figure under the intro: a smooth curve and the same curve
   rounded to 2^bits levels. The slider changes the bit width.
   To remove the figure, delete <figure class="signal"> and the script tag
   from index.html; nothing else depends on this file. */

(function () {
  var figure = document.querySelector(".signal");
  if (!figure) return;

  var WIDTH = 960, HEIGHT = 96, PAD = 6, SAMPLES = 480;

  var curve  = figure.querySelector(".curve");
  var steps  = figure.querySelector(".steps");
  var slider = figure.querySelector("input");
  var bitsLabel   = figure.querySelector(".bits");
  var levelsLabel = figure.querySelector(".levels");

  // The curve itself: any function of t in [0, 1] that returns a value in [0, 1].
  function signal(t) {
    return 0.5
      + 0.30 * Math.sin(2 * Math.PI * (2.0 * t + 0.62))
      + 0.17 * Math.sin(2 * Math.PI * (0.75 * t + 0.05));
  }

  function y(value) {
    return (PAD + (1 - value) * (HEIGHT - 2 * PAD)).toFixed(1);
  }

  function draw() {
    var bits = Number(slider.value);
    var levels = Math.pow(2, bits);
    var smooth = "", stepped = "", previous = null;

    for (var i = 0; i <= SAMPLES; i++) {
      var t = i / SAMPLES;
      var x = (t * WIDTH).toFixed(1);
      var value = signal(t);
      var rounded = Math.round(value * (levels - 1)) / (levels - 1);

      smooth += (i ? "L" : "M") + x + " " + y(value);
      if (previous === null) stepped = "M" + x + " " + y(rounded);
      else if (rounded !== previous) stepped += "H" + x + "V" + y(rounded);
      previous = rounded;
    }

    curve.setAttribute("d", smooth);
    steps.setAttribute("d", stepped + "H" + WIDTH);
    bitsLabel.textContent = bits + (bits === 1 ? " bit" : " bits");
    levelsLabel.textContent = levels;
  }

  slider.addEventListener("input", draw);
  draw();
  figure.hidden = false;
})();
