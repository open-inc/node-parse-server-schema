# [5.1.0](https://github.com/open-inc/node-parse-server-schema/compare/v5.0.0...v5.1.0) (2026-12-03)


### Features

* Highlight class relations on hover in draw HTML ([d761708](https://github.com/open-inc/node-parse-server-schema/commit/d76170814258216c0da8f1e771b0b537ff442202))

# [5.0.0](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.8...v5.0.0) (2026-12-03)


* feat!: Load .env only in the CLI and drop dotenv ([aa31d95](https://github.com/open-inc/node-parse-server-schema/commit/aa31d95725624dc32eaf1d001a93b626d5113ab5))
* feat!: Require Node.js >=22.12.0 ([cc33eeb](https://github.com/open-inc/node-parse-server-schema/commit/cc33eebf4f69db285540939a2b51869633bfba18))
* feat!: Upgrade draw HTML to Mermaid 12 with ELK layout ([63aa668](https://github.com/open-inc/node-parse-server-schema/commit/63aa6685fddc75d047d8288d96f1421683bf16be))


### Bug Fixes

* Pin Mermaid version in HTML diagram ([c97ee69](https://github.com/open-inc/node-parse-server-schema/commit/c97ee6901bd20d2c1d7760fad969ee25812b22ec))
* Strip {{PREFIX}} placeholder from pointer targets in draw ([a48522c](https://github.com/open-inc/node-parse-server-schema/commit/a48522c70edb480627f54298e53b800d44131f0c))


### Features

* Export draw from the package entry point ([2a6aa49](https://github.com/open-inc/node-parse-server-schema/commit/2a6aa49031e75b69f0e20572cf821729255bdd2c))


### BREAKING CHANGES

* The draw option --default-renderer (defaultRenderer)
is replaced by --layout elk|dagre (layout) and --look classic|neo (look).

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
* Importing the package (e.g. loadConfig) no longer loads a
.env file as a side effect. Library users must provide the variables via
the environment themselves.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
* Requires Node.js >=22.12.0 (previously no minimum was declared).

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

## [4.1.8](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.7...v4.1.8) (2026-10-16)


### Bug Fixes

* update handlebars dependency to version 4.7.10 ([812e0dd](https://github.com/open-inc/node-parse-server-schema/commit/812e0dd323f23b3d4b5d941d0c3138199ea208b9))

## [4.1.7](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.6...v4.1.7) (2026-10-13)


### Bug Fixes

* Stop crashing on missing --ignore/--include in log output ([ccbb26c](https://github.com/open-inc/node-parse-server-schema/commit/ccbb26cd2b5fed9a35b1dfa09a10942c202ebbcd))

## [4.1.6](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.5...v4.1.6) (2026-10-13)


### Bug Fixes

* Handle missing --include/--ignore in typescript log ([27e17d2](https://github.com/open-inc/node-parse-server-schema/commit/27e17d225e1ccfa7ad644321abea10c247fc11e8))

## [4.1.5](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.4...v4.1.5) (2026-09-28)


### Bug Fixes

* Update node version ([82772b6](https://github.com/open-inc/node-parse-server-schema/commit/82772b66b437227eea46108e2ed784e0884cb521))

## [4.1.4](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.3...v4.1.4) (2026-09-28)


### Bug Fixes

* Update workflow for OIDC ([b9605cf](https://github.com/open-inc/node-parse-server-schema/commit/b9605cf700ae2bacc509909e16d2204d15613c27))

## [4.1.3](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.2...v4.1.3) (2026-09-28)


### Bug Fixes

* Add more logging ([44f39c8](https://github.com/open-inc/node-parse-server-schema/commit/44f39c8de31abf58c92ac5653d603e04c35a2747))

## [4.1.2](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.1...v4.1.2) (2026-09-14)


### Bug Fixes

* move ts and prerttier to peer / dev in order to prevent the inclusion in node modules of consuming  libs ([d043fff](https://github.com/open-inc/node-parse-server-schema/commit/d043fff5da210854a433b5db93531a29684e6206))

## [4.1.1](https://github.com/open-inc/node-parse-server-schema/compare/v4.1.0...v4.1.1) (2026-04-23)


### Bug Fixes

* Removed Semantic Release from Dependencies and use GHA instead ([04cf643](https://github.com/open-inc/node-parse-server-schema/commit/04cf643524469df56f7f7356f8ea3fc159eda061))
* Updated package-lock ([a41fe61](https://github.com/open-inc/node-parse-server-schema/commit/a41fe61b963a450998ded2ee1d5a04b8f0d2e09c))

# [4.1.0](https://github.com/open-inc/node-parse-server-schema/compare/v4.0.1...v4.1.0) (2026-04-09)


### Features

* Add draw command ([cdaf76a](https://github.com/open-inc/node-parse-server-schema/commit/cdaf76afc5021267d627b2c8dd20fdf3b2559279))

## [4.0.1](https://github.com/open-inc/node-parse-server-schema/compare/v4.0.0...v4.0.1) (2026-04-01)


### Bug Fixes

* Update packages due to CVE ([fa594f4](https://github.com/open-inc/node-parse-server-schema/commit/fa594f4af873f7a73ff79730695d0f44cd5e7d52))

# [4.0.0](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.7...v4.0.0) (2026-01-26)


### Bug Fixes

* Add import-parse-statement ([7f19568](https://github.com/open-inc/node-parse-server-schema/commit/7f195688f4067cac7227344276730b0caf7d363a))


### BREAKING CHANGES

* Current --global-sdk option is removed!You can control the import manually.

## [3.0.7](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.6...v3.0.7) (2025-12-29)


### Bug Fixes

* Anonymize parse master key in log ([dcb4de4](https://github.com/open-inc/node-parse-server-schema/commit/dcb4de41b69df1a29150328edc69a71aaeab1701))

## [3.0.6](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.5...v3.0.6) (2025-10-24)


### Bug Fixes

* Fixed nullable field check ([5bc537d](https://github.com/open-inc/node-parse-server-schema/commit/5bc537d5492aa57b26532317722bf4d0957447ed))
* Unify some types ([6b54b98](https://github.com/open-inc/node-parse-server-schema/commit/6b54b98c872c4203964b5e0b83d146c6fd62f824))

## [3.0.5](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.4...v3.0.5) (2025-09-18)


### Bug Fixes

* Fix spacing in setters ([3ee0cba](https://github.com/open-inc/node-parse-server-schema/commit/3ee0cbae6887801733c6f1b48a7350b99301149b))

## [3.0.4](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.3...v3.0.4) (2025-09-18)


### Bug Fixes

* move null to undefined ([f0ac266](https://github.com/open-inc/node-parse-server-schema/commit/f0ac2669f99a72a5372547455568fb19d5c218d5))

## [3.0.3](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.2...v3.0.3) (2025-09-18)


### Bug Fixes

* Fix getter and setter nullable ([2a32439](https://github.com/open-inc/node-parse-server-schema/commit/2a3243947a5fc0e66ea88a41b4e832287cbf7bb2))

## [3.0.2](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.1...v3.0.2) (2025-09-18)


### Bug Fixes

* Copy handlebars templates during build ([b7e27f5](https://github.com/open-inc/node-parse-server-schema/commit/b7e27f58440fe544d0192f559c70e14e6d28d2d4))

## [3.0.1](https://github.com/open-inc/node-parse-server-schema/compare/v3.0.0...v3.0.1) (2025-09-18)


### Bug Fixes

* Fix documentation ([06d551e](https://github.com/open-inc/node-parse-server-schema/commit/06d551e34a5cb2789a467c624ff533debb4d237e))

# [3.0.0](https://github.com/open-inc/node-parse-server-schema/compare/v2.0.4...v3.0.0) (2025-09-18)


### Features

* Add config singleton ([a09cf5f](https://github.com/open-inc/node-parse-server-schema/commit/a09cf5f33354119c90ee34b0bd81550935d6685d))
* Use handlebars to create files and enhance cli options ([c785207](https://github.com/open-inc/node-parse-server-schema/commit/c785207d33f1239317e48b448f0fe491207bfd42))


### BREAKING CHANGES

* The new functionality are probably not backwards compatible!

## [2.0.4](https://github.com/open-inc/node-parse-server-schema/compare/v2.0.3...v2.0.4) (2025-09-08)


### Bug Fixes

* Use custom field type in all fields ([e6a097b](https://github.com/open-inc/node-parse-server-schema/commit/e6a097b13860032dcb1ecfe6c11963c4b57c4549))

## [2.0.3](https://github.com/open-inc/node-parse-server-schema/compare/v2.0.2...v2.0.3) (2025-09-04)


### Bug Fixes

* Use deepCopy for schema picking ([3c046b8](https://github.com/open-inc/node-parse-server-schema/commit/3c046b803706c4d611efbd4b9a690ae409a44cbc))

## [2.0.2](https://github.com/open-inc/node-parse-server-schema/compare/v2.0.1...v2.0.2) (2025-09-04)


### Bug Fixes

* Remove unused log ([4d98728](https://github.com/open-inc/node-parse-server-schema/commit/4d987280aa9226276a6f919861d18e6eecf11195))

## [2.0.1](https://github.com/open-inc/node-parse-server-schema/compare/v2.0.0...v2.0.1) (2025-09-04)


### Bug Fixes

* Add semantic release npm ([08292cf](https://github.com/open-inc/node-parse-server-schema/commit/08292cf2b395e4561a58823a477e819fe99fd9b5))

# [2.0.0](https://github.com/open-inc/node-parse-server-schema/compare/v1.7.12...v2.0.0) (2025-09-04)


### Bug Fixes

* Provide example config file ([113bf5e](https://github.com/open-inc/node-parse-server-schema/commit/113bf5e6709b7fc40cd58e4346d56b7ac2e9077d))


### Features

* Refactor structure and move to esm ([8552b6d](https://github.com/open-inc/node-parse-server-schema/commit/8552b6d8e4057ce87564571611b2b85217692cee))


### BREAKING CHANGES

* This is the next version. Old configuration will work probably. The basic restructuring argued for a major version.
