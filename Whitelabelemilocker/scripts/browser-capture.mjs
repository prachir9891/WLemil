// Freeze only the test tab; the running application keeps its original animations.
export async function captureViewport(page, path) {
  await page.bringToFront();
  await page.evaluate(() => {
    for (const animation of document.getAnimations()) {
      if (animation.effect?.getTiming().iterations === Infinity) {
        animation.pause();
        animation.currentTime = 0;
      } else {
        try {
          animation.finish();
        } catch {}
      }
    }
  });
  await page.screenshot({ path, timeout: 60000 });
}
