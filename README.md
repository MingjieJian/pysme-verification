# PySME Verification

What happens to a mathematical proof when its formula becomes part of a stellar spectrum calculation?

## Executable Scientific Knowledge in Stellar Radiative Transfer

**[Open the interactive chapter](https://mingjiejian.github.io/pysme-verification/stellar-transfer/)**

To read offline, download the repository and open `docs/stellar-transfer/index.html` in a browser. Keep the files in the chapter directory together. No installation is required.

Start with a single layer of a stellar atmosphere. Change its optical thickness and watch the transmitted light and the layer’s own emission change. Then follow the function `emit` from its Lean definition into an experimental build of SMElib.

In **Verification**, try exchanging the shallow and deep source values. A constant source hides the mistake. A source that changes with depth reveals it. In **Stellar spectra**, choose one of two atmospheres and three spectral lines to see where the compiled function contributed to a synthetic spectrum.

## Checking the evidence

The browser computes the single-layer illustration and displays recorded proof results and spectra. It does not run Lean or synthesize new stellar spectra. The proof covers a real-arithmetic identity for a specified quadratic Bézier source. The floating-point and stellar comparisons are numerical experiments.

Extract [the E04 evidence package](docs/stellar-transfer/E04-evidence.zip). From the extracted `E04` directory, run `python3 verify.py` with Python 3.11 and its standard library. Read `EVIDENCE.md` for the expected discrepancies and instructions for rerunning all four proof checks with Lean 4.19.0 and the pinned Mathlib revision. The bundle excludes the external model atmospheres and full synthesis environment.

## Citation and reuse

Mingjie Jian, *PySME Verification: Executable Scientific Knowledge in Stellar Radiative Transfer*. Please include the Git revision you used. See [CITATION.cff](CITATION.cff).

Original code, including Lean definitions and proofs, is available under [BSD-3-Clause](LICENSE). Original teaching text, figures and recorded data are available under [CC BY 4.0](LICENSE-CONTENT). These terms cover different parts of the work. [Third-party notices](THIRD_PARTY_NOTICES.md) identify upstream material and its terms.
