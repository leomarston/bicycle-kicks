// Load the unmodified published game. No credentials, cloud namespace or script proxy.
(async () => {
  const canvas = document.querySelector('#game');
  const status = document.querySelector('#status');
  const url = name => new URL(name, document.baseURI).href;
  const fail = error => {
    status.hidden = false;
    status.textContent = 'Bicycle Kicks could not load. Try a browser with WebGL 2 enabled.';
    console.error(error);
  };
  try {
    rive.RuntimeLoader.setWasmUrl(url('rive.wasm'));
    rive.RuntimeLoader.setWasmFallbackUrl?.(url('rive_fallback.wasm'));
    const file = new rive.RiveFile({src: url('bicycle-kicks.riv'), enableGPUCanvas: true});
    await file.init();
    const board = file.getInstance().defaultArtboard();
    const machine = board.stateMachineCount() ? board.stateMachineByIndex(0).name : undefined;
    board.delete();
    const game = new rive.Rive({
      riveFile: file,
      canvas,
      autoplay: true,
      autoBind: true,
      enableGPUCanvas: true,
      enableMultiTouch: true,
      stateMachine: machine,
      focusOptions: {allowFocusInterrupt: true},
      layout: new rive.Layout({fit: rive.Fit.Contain, alignment: rive.Alignment.Center}),
      onLoad: () => {
        game.resizeDrawingSurfaceToCanvas();
        canvas.focus({preventScroll: true});
        status.hidden = true;
      },
      onLoadError: fail
    });
    new ResizeObserver(() => game.resizeDrawingSurfaceToCanvas()).observe(canvas);
  } catch (error) {
    fail(error);
  }
})();
