# Attribution and reuse

Mingjie Jian, *PySME Verification: Executable Scientific Knowledge in Stellar Radiative Transfer* (2026).

The accompanying LICENSE applies to original software, including the Lean source, verification scripts and browser code. LICENSE-CONTENT applies to original prose, figures and recorded numerical data under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). For adaptations, credit the author, link to the licence and indicate changes. The two licences apply by content, including within files that mix code and prose.

The spectra record experiments with PySME 1.3.2 and SMElib 6.13.25 using two plane-parallel MARCS models. The package does not distribute those model files, a full line catalogue, solver binaries, Lean or Mathlib. The original providers' terms continue to apply to their materials.

## SMElib

The integration patch in E04/results/integration.diff and its copy in presets.js contain excerpts from src/sme/sme_synth_faster.cpp. The experimental patch calls the compiled function for optical thicknesses from 0.001 inclusive to 100 exclusive. Upstream source at revision a19aebcb0e5f4cab2c6bba9c4484fbe1e7d2d637:

https://github.com/SpectroscopyMadeEasy/SMElib/blob/a19aebcb0e5f4cab2c6bba9c4484fbe1e7d2d637/src/sme/sme_synth_faster.cpp

The following upstream notice applies to those excerpts.

BSD 3-Clause License

Copyright (c) 2020, AWehrhahn
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
