# Roadmap

State as of 14 December 2026. There are no dates here: a version is released when all required items are closed, not
by the calendar. Details for each item are in [Project status](status.md), known problems are in
[Release Notes](release-notes.md).

## How versions are meant to be released

<div class="gantt" role="img" aria-label="Release stages: development snapshots now, then freeze, tags, build and release 0.1.0">
<div class="g-col dev now"><span class="g-phase">Development</span><i class="g-bar"></i><span class="g-label">Snapshot</span></div>
<div class="g-col prep"><span class="g-phase">Release preparation</span><i class="g-bar"></i><span class="g-label">Freeze</span></div>
<div class="g-col prep"><span class="g-phase">&nbsp;</span><i class="g-bar"></i><span class="g-label">Manifest and tags</span></div>
<div class="g-col prep"><span class="g-phase">&nbsp;</span><i class="g-bar"></i><span class="g-label">Build and sign</span></div>
<div class="g-col rel"><span class="g-phase">Release</span><i class="g-bar"></i><span class="g-label">0.1.0</span></div>
</div>
<p class="rm-note">The highlighted stage is where the project is now. System call numbers do not change at any stage.</p>

<ol class="rm-steps">
<li class="on"><b>Snapshot</b><small>Tag <code>v0.1.0-dev.N</code> on all repositories. Now: <code>0.1.0-dev.1</code>.</small></li>
<li><b>Freeze</b><small><code>main</code> is frozen once the required items are closed.</small></li>
<li><b>Manifest and tags</b><small>A "repository = commit" table and a <code>v0.N.P</code> tag on every repository.</small></li>
<li><b>Build and signing</b><small>The image is built and signed with the release key, checksums are computed.</small></li>
<li><b>Release</b><small>Published with Release Notes, signatures and the verification key.</small></li>
</ol>

## Versions

<ol class="rm-tl">
<li class="done">
<div class="rm-head"><span class="rm-ver">0.1.0-dev.1</span><span class="rm-title">Snapshot</span><span class="rm-tag">Implemented</span></div>
<p>A tag on all 40 repositories and a manifest of what is in it. This is not a release: there is no image to download.</p>
</li>
<li class="now">
<div class="rm-head"><span class="rm-ver">0.1.0</span><span class="rm-title">First version: console <code>server</code>, x86_64</span><span class="rm-tag">Partly implemented</span></div>
<p>Green is checked in QEMU. What is left for the release is shown in amber.</p>
<ul class="rm-chips">
<li class="ok">boot and login</li><li class="ok">data after power loss</li><li class="ok">install from ISO to disk</li><li class="ok">A/B update</li><li class="ok">Recovery</li><li class="ok">user permissions</li><li class="ok">shell scripts</li><li class="ok">network and <code>ppm</code></li>
<li class="no">release build and signing</li><li class="no">checks on physical hardware</li><li class="no">hours of running under load</li><li class="no">a full set of commands</li>
</ul>
</li>
<li>
<div class="rm-head"><span class="rm-ver">outside 0.1</span><span class="rm-title">Extra progress</span><span class="rm-tag">Experimental</span></div>
<p>The desktop is not part of the goal of the first version. The Desktop profile image already boots to the desktop in QEMU.</p>
</li>
<li>
<div class="rm-head"><span class="rm-ver">after 0.1</span><span class="rm-title">Recovery protection</span><span class="rm-tag">Planned</span></div>
<p>A recovery key that the installer shows once. Encryption of the data volume: today the disk can be read from any installation USB stick. Owner confirmation from a phone, without a network.</p>
</li>
<li>
<div class="rm-head"><span class="rm-ver">platforms</span><span class="rm-title">Other hardware</span><span class="rm-tag">Partly implemented</span></div>
<p>The first version targets x86_64 only. What has run on other platforms and what has been checked is in <a href="hardware.html">Hardware Notes</a>.</p>
</li>
</ol>

<p class="rm-note">The release order was proposed on 2026-12-13 and may change. The statuses mean the same as elsewhere on this site: "implemented" works, "partly implemented" works only in some places, "planned" has not started.</p>
