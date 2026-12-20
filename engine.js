"use strict";

(() => {
  const canvas=document.getElementById("gameCanvas");
  const config=window.KC_CONFIG;

  function resize() {
    canvas.width=config.logicalWidth;
    canvas.height=config.logicalHeight;
    const parent=canvas.parentElement;
    const bounds=parent.getBoundingRect ? parent.getBoundingRect() : parent.getBoundingClientRect();
    const availableWidth=bounds.width;
    const availableHeight=bounds.height;
    const scale=Math.min(availableWidth/config.logicalWidth,availableHeight/config.logicalHeight);
    const width=config.logicalWidth*scale;
    const height=config.logicalHeight*scale;
    canvas.style.width=`${width}px`;
    canvas.style.height=`${height}px`;
    canvas.style.left=`${(availableWidth-width)/2}px`;
    canvas.style.top=`${(availableHeight-height)/2}px`;
  }

  function start(callback) {
    let previous=performance.now();
    function frame(now) {
      const delta=Math.min(now-previous,100);
      previous=now;
      callback(now,delta);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  window.KC_ENGINE={resize,start};
  window.addEventListener("resize",resize);
  resize();
})();
