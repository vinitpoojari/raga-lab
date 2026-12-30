C major vocal sampler • fixed Sa = C4
Serve this folder at /swaras/ and load <script src="/swaras/swaras.js"></script>.
For ES modules add export before the loadSwaras declaration and import it.
Use the existing AudioContext. On a user gesture:
  await ctx.resume();
  const voice = await loadSwaras(ctx, '/swaras/');
Cache voice. In the exercise scheduler, branch BEFORE creating an oscillator:
  if (mode === 'voice') {
    voice.play(index, absoluteStartTime, durationSeconds);
    return;
  }
To route through an existing master gain pass it as the fourth argument.
Stop with voice.stop() and cancel any future calls from your scheduler.
Index 0 to 7 = S R2 G3 M1 P D2 N3 upper S. Preserve octave.
Use the context clock in seconds. Each WAV lasts 3 s including its ending fade.
For clearer articulation try 0.45–1.5 s. No automatic transposition or gamakas.
Upper Sa is derived from the same take as Sa. Samples use repeated sustained vowels.
If loading fails display the error and check the WAV URL. Avoid silent synth fallback.
