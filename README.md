## Job demo delivery checks · December 26, 2026

The public site verifier follows static and lazy JavaScript imports with esbuild, rejects Vite placeholders for Node-only modules and checks that the server returns JavaScript. The verifier requires a separate site build, server code, Express, esbuild and a TypeScript runtime.

The [selected file](SOURCE_ADDENDUM_ALPHA111_JOB_PAGES.json) matches canonical commit `c7696db1b6eb76689b79735667999d34e47e3c9b`. Previous inventories apply to all other files.

## Public site delivery checks · December 26, 2026

The verifier checks the current reasoning timeline, its accessible description, the homepage link to the job demo and the delivery of the existing routes. It relies on a separate compiled site, server code, Express and a TypeScript runtime. This source excerpt does not include a deployed service or an installer.

The [selected file](SOURCE_ADDENDUM_ALPHA111_DELIVERY.json) matches canonical commit `8624c245f74dbeee42e47b74a723209b403c342e`. Previous inventories apply to all other files.

## Public control inventory generation · December 24, 2026

These [selected revisions](SOURCE_ADDENDUM_ALPHA105_SELECTION.json) match canonical commit `af2d3b3ecfd0f5b79875bb7618bde585885d0c2a`. The inventories below still apply to all other paths. This excerpt omits dependencies including private host services, additional shared modules and runtime assets. It cannot build the product on its own. Source availability does not grant access to a device or prove release acceptance.

## Public site delivery checks · December 24, 2026

The [selected files](SOURCE_ADDENDUM_20261224.json) match canonical commit `5ed5386c7df2afde78fed6774aa6d07bdb6b5094`. All other files retain their earlier revisions. This partial source preview omits parts of the application, runtime dependencies and media. It does not establish release approval, hardware safety or live service access.

## Consolidated .83 source checkpoint

The [frozen selected-source inventory](SOURCE_FREEZE_DESKTOP_ALPHA83.json) pins 504 selected paths to canonical commit `7e5414c4b2eaac794f8cb0a46bfa53570631c68a`, with exact export hashes and any declared transformations or exceptions. Earlier candidate notes below are historical preparation evidence. Existing omitted-dependency and license notices remain in force. This source-only checkpoint does not establish signed-desktop, website, scientific or live-game acceptance.

# CasimirBot general scripts source preview

This **MIT-licensed source-only preview** contains 502 selected first-party script paths from CasimirBot's broader non-NHM2-named script triage. The owner has confirmed the right to release first-party code under MIT. The [inventory](SOURCE_SELECTION.json) records the exact selected bytes. Fifty-seven paths have separate environment/scientific reviews, and sixteen tracked temporary debug scripts are withheld.

The exact inventory records one repaired source blob: `scripts/helix-ask-image-lens-acceptance-probe.ts` requires an explicit `--image` argument or `HELIX_ASK_IMAGE_PATH` instead of embedding a developer's local clipboard path. The other 501 script blobs remain pinned to the original source commit. This repair changes no Helix Ask server behavior.

The selection mixes build and test helpers, deployment and provider probes, and research utilities. It is not a standalone CLI, supported deployment kit, or executable product release. Some scripts rely on private services, local configuration, external packages, data, or credentials supplied at runtime. Inclusion does not establish that a script is safe to run against a live service.

In particular, `scripts/hull-mis-clone.ts` can alter an existing local RayTracingMIS checkout's Git remote and branch when run. Review its target directory and upstream terms before executing it; this source snapshot does not include or run that external project.

The [MIT license](LICENSE) covers selected first-party source and authored repository text. The [dependency, data, and operational notes](THIRD_PARTY_NOTICES.md) inventory direct imports and external inputs without bundling them or claiming independent execution support.

Research and warp-related files retain their original exploratory or diagnostic status. No physical viability, accepted proof, or certified gate result is claimed here. Source publication does not grant access to live services, external repositories, data, model weights, or deployment credentials.

## Unpublished release candidate proposal

The local [candidate inventory](SOURCE_ADDENDUM_RELEASE_CANDIDATE.json) records six changed scripts and two new smoke-environment helper/test files. These are reviewed working-tree bytes based on canonical commit 2113d0e7547b018220da38d6adc4f36b5718fcd4; the candidate is not frozen, published or matched to a new signed binary. The public baseline remains 16cec786cfabaad81ec58781707b576edbbc50d4.

The updates cover room catalog capacity, public connection guidance, guide/static delivery checks, bounded reflection fixtures and isolated Replit smoke/compaction behavior. Shared/server modules, site builds, runtime data and deployment credentials are omitted. Source inspection and isolated tests do not establish live domain, room, model, game or signed installer acceptance. No compaction, deployment or live-room mutation was run for this source proposal.


## Current public UI inventory proposal

`SOURCE_ADDENDUM_PUBLIC_UI_INVENTORY.json` records the reviewed current control-identity and metadata updates, including exact canonical/export hashes. The source catalog covers 784 controls; its three existing route bindings remain unchanged. This proposal adds no permissions or new dependencies and preserves existing omitted dependencies and notices. It remains source-only, unpublished, and is not evidence of an installed or signed release.


## Consolidated candidate dependency boundaries

The [current dependency disclosure](DEPENDENCY_BOUNDARIES_CURRENT_CANDIDATE.json) names 2 omitted dependencies referenced by this selected preview. These code, documentation and evidence dependencies are not supplied by this repository; their call sites and tests do not make it a standalone build. This disclosure preserves the existing selected-source boundary and does not remove those capabilities from the separate consolidated desktop/domain candidate. Private package receipts, live account/room authority, research evidence, and public release acceptance remain separate checks. This candidate is not published.
