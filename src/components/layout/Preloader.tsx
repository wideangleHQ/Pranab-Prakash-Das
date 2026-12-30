import "./Preloader.css";

import { profile } from "@/content/profile/profile";

/** Two compositions from one text: three lines wide, five lines tall. */
const headline = [["A", "Journey"], ["of", "Public"], ["Service."]];

/*
 * Runs while the page is parsed, so nothing shows before it. Everything depends
 * on `data-preloader` on <html>: without JavaScript there is no preloader, and
 * the first timer always ends it. Moving between sections never runs it again.
 */
const script = `(function () {
  var root = document.documentElement;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var left = false;
  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  function leave() {
    if (left) return;
    left = true;
    root.dataset.preloader = "exit";
    setTimeout(function () { delete root.dataset.preloader; }, calm ? 0 : 950);
  }
  root.dataset.preloader = "wait";
  setTimeout(leave, 6000);
  document.addEventListener("DOMContentLoaded", function () {
    // Laying out first makes the browser request the fonts being waited for.
    document.body.getBoundingClientRect();
    Promise.race([document.fonts.ready, wait(1200)]).then(function () {
      if (left) return;
      root.dataset.preloader = "on";
      var images = Array.from(
        document.querySelectorAll("#home img"),
        function (image) { return image.decode().catch(function () {}); }
      );
      Promise.all([wait(calm ? 900 : 2100)].concat(images)).then(leave);
    });
  });
})();`;

/** Opening title, shown on every full page load until the hero is ready. */
export function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="preloader" aria-hidden="true">
        <div className="preloader__row">
          <span>{profile.fullName}</span>
          <span>Odisha</span>
        </div>
        <p className="preloader__title">
          {headline.map((line) => (
            <span key={line[0]} className="preloader__line">
              {line.map((word) => (
                <span key={word} className="preloader__mask">
                  <span className="preloader__word">{word}</span>
                </span>
              ))}
            </span>
          ))}
        </p>
        <div className="preloader__row">
          <span>An editorial profile</span>
        </div>
        <span className="preloader__progress" />
      </div>
    </>
  );
}
