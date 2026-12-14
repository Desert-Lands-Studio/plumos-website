<div class="plum-home">
<div class="plum-hero">
<div class="plum-hero-text">
<div class="plum-eyebrow">An operating system in Rust</div>
<h1 class="plum-h1">A small kernel. Drivers in separate processes.</h1>
<p class="plum-lead">PlumOS is written from scratch: its own ABI, executable and package formats, the <code>ppm</code> package manager, an app store and a graphics stack. Built by Desert Lands Studio; the source code is closed for now.</p>
<div class="plum-actions"><a class="plum-btn plum-btn-primary" href="status.html">Project status</a><a class="plum-btn" href="handbook/">Handbook</a></div>
<div class="plum-pill"><span class="plum-dot"></span>No official releases yet · snapshot 0.1.0-dev.1</div>
</div>
<div class="plum-card"><div class="plum-card-title">A kernel call on x86_64</div><pre class="plum-code">rax = 2        ; call number: open
rdi = path     ; arguments: rdi rsi rdx r10 r8 r9
syscall
; rax &lt; 0 is an error code, for example -2 (no such file)</pre><p class="plum-card-note">259 system calls, ABI 1.0.0. The Handbook page is in Russian for now.</p></div>
</div>
<h2 class="plum-h2">How it is built</h2>
<div class="plum-tiles"><div class="plum-tile"><span class="plum-num">01</span><b>Hybrid kernel</b><p>A small kernel. Whatever can live outside it is moved into services and drivers.</p></div><div class="plum-tile"><span class="plum-num">02</span><b>Drivers as processes</b><p>Drivers run in separate processes. A driver failure should not bring down the whole system. Access to resources is controlled by rights.</p></div><div class="plum-tile"><span class="plum-num">03</span><b>Its own ABI</b><p>A dedicated ABI with 259 system calls. The specification describes PlumOS interfaces and the values borrowed from FreeBSD and Linux.</p></div><div class="plum-tile"><span class="plum-num">04</span><b>Signature checks</b><p>The kernel sets a trust level from the signature. Unsigned code runs only in a sandbox. Packages are installed by <code>ppm</code>.</p></div></div>
<h2 class="plum-h2">Status as of 14 December 2026</h2>
<p class="plum-lead2">The system is not ready for a first version yet. Goal of 0.1: the console <code>server</code> profile on x86_64.</p>
<div class="plum-status"><div class="plum-card"><div class="plum-card-title">Verified in QEMU</div><div class="plum-chips"><span class="plum-chip plum-ok">boot and login</span><span class="plum-chip plum-ok">power loss</span><span class="plum-chip plum-ok">install from ISO</span><span class="plum-chip plum-ok">A/B update</span><span class="plum-chip plum-ok">Recovery</span><span class="plum-chip plum-ok">user permissions</span><span class="plum-chip plum-ok">network and ppm</span><span class="plum-chip plum-ok">desktop</span></div></div><div class="plum-card"><div class="plum-card-title">Planned and not done</div><div class="plum-chips"><span class="plum-chip plum-warn">physical hardware</span><span class="plum-chip plum-warn">long-running tests</span><span class="plum-chip plum-warn">release signing</span><span class="plum-chip plum-warn">disk encryption</span><span class="plum-chip plum-warn">the full set of commands</span></div></div></div>
<h2 class="plum-h2">Sections</h2>
<div class="plum-tiles"><a class="plum-tile plum-link" href="download.html"><b>Download</b><p>Images and signatures. No releases yet.</p></a><a class="plum-tile plum-link" href="release-notes.html"><b>Release Notes</b><p>Changes and known issues.</p></a><a class="plum-tile plum-link" href="hardware.html"><b>Hardware Notes</b><p>Which hardware it has been verified on.</p></a><a class="plum-tile plum-link" href="security.html"><b>Security</b><p>How to report a vulnerability.</p></a></div>
<p class="plum-foot">The documentation is licensed under <a href="https://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.</p>
</div>
