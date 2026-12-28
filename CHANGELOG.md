# Changelog

## [6.21.5](https://github.com/DouglasNeuroInformatics/libui/compare/v6.21.4...v6.21.5) (2026-12-28)

### Bug Fixes

* **Form:** do not submit the value of a field that the submitted date hides ([062fd1a](https://github.com/DouglasNeuroInformatics/libui/commit/062fd1a61103ced37590fa702640940d03d62a03))

## [6.21.4](https://github.com/DouglasNeuroInformatics/libui/compare/v6.21.3...v6.21.4) (2026-12-28)

### Bug Fixes

* **DateField:** keep the fields that depend on a date while it is typed ([6d4c96e](https://github.com/DouglasNeuroInformatics/libui/commit/6d4c96edaf4a6b97709f0d5a76802cdef9ddd8a4))
* **Form:** say why an incomplete date is not submitted, and clear one being typed on reset ([a165ae8](https://github.com/DouglasNeuroInformatics/libui/commit/a165ae8f760e94ce8a9d03fffaa4b64433e486d8))

## [6.21.3](https://github.com/DouglasNeuroInformatics/libui/compare/v6.21.2...v6.21.3) (2026-12-28)

### Bug Fixes

* **DateField:** submit the date that the field shows ([6e2a372](https://github.com/DouglasNeuroInformatics/libui/commit/6e2a3728c25af17c2787656e274104d9beda3657))

## [6.21.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.21.1...v6.21.2) (2026-12-16)

### Bug Fixes

* **Form:** infer dynamic render values from each field's deps ([14227e9](https://github.com/DouglasNeuroInformatics/libui/commit/14227e9fba68872deca5afc3af626ce85fe895ad))

## [6.21.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.21.0...v6.21.1) (2026-12-16)

### Bug Fixes

* **SearchBar:** prevent the page from reloading when the user presses enter ([f25d8e9](https://github.com/DouglasNeuroInformatics/libui/commit/f25d8e9bb004166e8b0434297a544cfd7bc94ab4))

## [6.21.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.20.2...v6.21.0) (2026-12-16)

### Features

* **Form:** pass only the values named in deps to the render function of a dynamic field ([07e109c](https://github.com/DouglasNeuroInformatics/libui/commit/07e109cd7ffb52218257977a51424396f0eb4845)), closes [#24](https://github.com/DouglasNeuroInformatics/libui/issues/24)

### Bug Fixes

* **Form:** select the current dependencies before rendering a dynamic field ([6c5c658](https://github.com/DouglasNeuroInformatics/libui/commit/6c5c6581729ae200c814ed7b6f10e7604fe2c9ff))

## [6.20.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.20.1...v6.20.2) (2026-12-16)

### Bug Fixes

* **DataTable:** encode column IDs in the CSS variable names for column sizes ([9d1c35c](https://github.com/DouglasNeuroInformatics/libui/commit/9d1c35c31fa90f98c4f6ff2956140d14c9622100)), closes [#80](https://github.com/DouglasNeuroInformatics/libui/issues/80)
* **Form:** use the visible label as the accessible name of the submit and reset buttons ([50bc7c4](https://github.com/DouglasNeuroInformatics/libui/commit/50bc7c415933f25c751654f0ef3e6b96f131c9c7)), closes [#108](https://github.com/DouglasNeuroInformatics/libui/issues/108)

## [6.20.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.20.0...v6.20.1) (2026-12-15)

### Performance Improvements

* **ComboBox:** import the combobox from its Base UI subpath ([7333033](https://github.com/DouglasNeuroInformatics/libui/commit/7333033fc233654c2ad1d092d97a57248fa46213))

## [6.20.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.19.2...v6.20.0) (2026-11-10)

### Features

* add exclusive options to set fields ([cc58309](https://github.com/DouglasNeuroInformatics/libui/commit/cc58309f498a316a1f7a8bbc9068d490e953a1a4)), closes [#127](https://github.com/DouglasNeuroInformatics/libui/issues/127)

## [6.19.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.19.1...v6.19.2) (2026-10-30)

### Bug Fixes

* annotate props with named react type imports ([7194415](https://github.com/DouglasNeuroInformatics/libui/commit/71944153a9b7cdda24786f2e7db9701a295bfb81))

## [6.19.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.19.0...v6.19.1) (2026-10-30)

### Bug Fixes

* import the React types the declarations annotate props with ([a44eec9](https://github.com/DouglasNeuroInformatics/libui/commit/a44eec9b9101f64fd84993b0babf905991adfad7))

## [6.19.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.18.0...v6.19.0) (2026-10-30)

### Features

* accept column pinning in a server-mode data table's initial state ([24314ea](https://github.com/DouglasNeuroInformatics/libui/commit/24314ea264c0a7b20ea58a553c4e881b3ee31fe2))

## [6.18.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.17.0...v6.18.0) (2026-10-07)

### Features

* adjust date time field to be it own field in scalar field ([caf403e](https://github.com/DouglasNeuroInformatics/libui/commit/caf403e661e1ee3a60ab81875f688e2a1aa70331))
* open field descriptions on hover ([6727a4f](https://github.com/DouglasNeuroInformatics/libui/commit/6727a4fa79e6cdb48ff13d65f59f8536df356ab7))

## [6.17.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.16.1...v6.17.0) (2026-10-05)

### Features

* add datetime picker component ([9f903d6](https://github.com/DouglasNeuroInformatics/libui/commit/9f903d69e47f238e6f7de6f404626c177a7e6135))
* add segemented time component for 24 hr time editing ([1395c7c](https://github.com/DouglasNeuroInformatics/libui/commit/1395c7ce58524bb2493010eeea641a38491ecc53))
* make timebox bigger so am/pm is visible ([8565e81](https://github.com/DouglasNeuroInformatics/libui/commit/8565e8113e43e0c920cb0ba9d4e71640f6972af1))
* use toDate string instead of toIsoString function ([c11114f](https://github.com/DouglasNeuroInformatics/libui/commit/c11114fbded9419274ffb0e8e3fbe250a2d94bda))

## [6.16.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.16.0...v6.16.1) (2026-08-26)

### Bug Fixes

* stack number radio fields vertically when there are few options ([0bda907](https://github.com/DouglasNeuroInformatics/libui/commit/0bda907cbf46abdc6db969afa470c35b06d835dc)), closes [#118](https://github.com/DouglasNeuroInformatics/libui/issues/118)

## [6.16.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.15.0...v6.16.0) (2026-08-19)

### Features

* remove custom comment and code for allowCustomValue flag in combobox ([ef77c81](https://github.com/DouglasNeuroInformatics/libui/commit/ef77c81f614c9ab3b47e7359708deb89e4d32587))
* remove substitute comment and code for generatePassword method ([59ccc90](https://github.com/DouglasNeuroInformatics/libui/commit/59ccc90d29e5b24632ebf1fea142e0ce19f91b40))

## [6.15.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.14.0...v6.15.0) (2026-08-19)

### Features

* add generate password method to password string field ([256b38b](https://github.com/DouglasNeuroInformatics/libui/commit/256b38b29be45a1f08736c1422630ec41721390c))
* add story of password field with generate password tool ([d2b765e](https://github.com/DouglasNeuroInformatics/libui/commit/d2b765ee9db697e10dc7799fa3e8312ccaec4829))
* adjust method and story to reflect and example passphrase generator instead ([29af006](https://github.com/DouglasNeuroInformatics/libui/commit/29af006a9165afc7405b1542ad1c1c10c62a7517))
* change method name back to password for semantics ([05f8bd8](https://github.com/DouglasNeuroInformatics/libui/commit/05f8bd82bc8d195ce6e8cba58143596137a84861))
* use crypto random for the example password generator method ([43414af](https://github.com/DouglasNeuroInformatics/libui/commit/43414af238a9bf5aeb0072d5ceb249d916f8aef6))

## [6.14.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.13.0...v6.14.0) (2026-08-11)

### Features

* add passable allowCustomValue flag to string field combobox ([7805f0d](https://github.com/DouglasNeuroInformatics/libui/commit/7805f0d2cade7739c68cb41ec153aa7c01ef06bb))
* adjust for story with combobox ([3c18086](https://github.com/DouglasNeuroInformatics/libui/commit/3c18086fbf325d1419ac65d02f31745b988b8927))

## [6.13.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.12.0...v6.13.0) (2026-08-10)

### Features

* add combobox root to combobox components to allow for a custom input into combobox ([60e10a9](https://github.com/DouglasNeuroInformatics/libui/commit/60e10a92c0fe7e257c074854391ebbf0850da17a))
* add combobox with flag to stories ([b7c128c](https://github.com/DouglasNeuroInformatics/libui/commit/b7c128cf01b9278d944c920dbf0f9f46dbb6d525))

## [6.12.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.11.2...v6.12.0) (2026-08-05)

### Features

* **i18n:** add option to require complete translations ([2e30322](https://github.com/DouglasNeuroInformatics/libui/commit/2e30322aa48bbd333acdbae561101deb3787f5e2))

## [6.11.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.11.1...v6.11.2) (2026-08-04)

### Bug Fixes

* add explicit type annotation for resolvedLanguage ([3f4ce68](https://github.com/DouglasNeuroInformatics/libui/commit/3f4ce68fdbcb23ec4551a0a1ae88c233d32a96d9))

## [6.11.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.11.0...v6.11.1) (2026-08-04)

### Bug Fixes

* namespace augmentation for Language ([188f59c](https://github.com/DouglasNeuroInformatics/libui/commit/188f59c582b647d973cf720640c65ef77ad281ee))

## [6.11.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.10.0...v6.11.0) (2026-07-30)

### Features

* add translate feature to form block ([c928006](https://github.com/DouglasNeuroInformatics/libui/commit/c928006015b618eb6e867adf83f83e1de84aef38))

## [6.10.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.9.3...v6.10.0) (2026-07-27)

### Features

* **i18n:** add Spanish as a built-in language ([3d1a112](https://github.com/DouglasNeuroInformatics/libui/commit/3d1a112ca54939aa60d12436910d964098dceb83))

## [6.9.3](https://github.com/DouglasNeuroInformatics/libui/compare/v6.9.2...v6.9.3) (2026-07-22)

### Bug Fixes

* preserve data table state across prop updates ([ad0e012](https://github.com/DouglasNeuroInformatics/libui/commit/ad0e0125add16e0f92d0dbd7c412e6b126180581))

## [6.9.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.9.1...v6.9.2) (2026-07-21)

### Bug Fixes

* preserve data table state across prop updates ([976be28](https://github.com/DouglasNeuroInformatics/libui/commit/976be289c9c94cf204d51fc6df631a5a36734d39))

## [6.9.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.9.0...v6.9.1) (2026-07-20)

### Bug Fixes

* allow passing styles into data table root ([b1a7221](https://github.com/DouglasNeuroInformatics/libui/commit/b1a7221f2c4909a60277833df98d906a52531e73))

## [6.9.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.8.2...v6.9.0) (2026-07-17)

### Features

* add blocks to Form ([0ab0c0e](https://github.com/DouglasNeuroInformatics/libui/commit/0ab0c0ef6848ff8c43c1fd8133a6b3cc02c37ca3))

## [6.8.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.8.1...v6.8.2) (2026-07-14)

### Bug Fixes

* change dropdown menu radio item style ([4f7710f](https://github.com/DouglasNeuroInformatics/libui/commit/4f7710f57dfa77bd947c45d51062a8bb3fa585d9))

## [6.8.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.8.0...v6.8.1) (2026-07-02)

### Bug Fixes

* adjust combobox styles to match other fields ([587af96](https://github.com/DouglasNeuroInformatics/libui/commit/587af96be2170c25d858aac50c9dc9adb2b7c7d9))

## [6.8.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.7.1...v6.8.0) (2026-07-02)

### Features

* add combobox field option ([299d051](https://github.com/DouglasNeuroInformatics/libui/commit/299d05134dea49618c24398b721df0ba882429cb))

## [6.8.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.7.1...v6.8.0) (2026-07-02)

### Features

* add combobox field option ([299d051](https://github.com/DouglasNeuroInformatics/libui/commit/299d05134dea49618c24398b721df0ba882429cb))

## [6.8.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.7.1...v6.8.0) (2026-07-01)

### Features

* add combobox field option ([299d051](https://github.com/DouglasNeuroInformatics/libui/commit/299d05134dea49618c24398b721df0ba882429cb))

## [6.7.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.7.0...v6.7.1) (2026-05-13)

### Bug Fixes

* issue where data table internal sizing is not recomputed when columns change ([cda25ad](https://github.com/DouglasNeuroInformatics/libui/commit/cda25ad050797b4b2f22a8816b4d9f13ddaac2c0))

## [6.7.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.6.0...v6.7.0) (2026-05-13)

### Features

* add disableSearch option to DataTable ([8f4b784](https://github.com/DouglasNeuroInformatics/libui/commit/8f4b784de3c38f7b48c08f6eb93fad03ed2eaf66))

## [6.6.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.5.0...v6.6.0) (2026-05-08)

### Features

* add server-side pagination mode option to DataTable ([f367388](https://github.com/DouglasNeuroInformatics/libui/commit/f36738811c116ea6edd4ac61225e6980be786d7c))

## [6.5.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.4.0...v6.5.0) (2026-05-05)

### Features

* add disableAutoSuffix option to record array ([e8763f7](https://github.com/DouglasNeuroInformatics/libui/commit/e8763f78b9ec10858b77fecdfb631535b076ca40))

## [6.4.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.3.3...v6.4.0) (2026-04-28)

### Features

* add disableAutoPrefix option to number record field ([5d75bd4](https://github.com/DouglasNeuroInformatics/libui/commit/5d75bd45f8e6da1100f48da3f1dccd0a988f2410))

## [6.3.3](https://github.com/DouglasNeuroInformatics/libui/compare/v6.3.2...v6.3.3) (2026-03-29)

### Bug Fixes

* issue where data table layout is broken with both pinned columns and actions ([53faaba](https://github.com/DouglasNeuroInformatics/libui/commit/53faaba21dbc55464508d49ef0a68e41c61a18ff))

## [6.3.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.3.1...v6.3.2) (2026-03-26)

### Bug Fixes

* update lucide-react to v1 ([39337fc](https://github.com/DouglasNeuroInformatics/libui/commit/39337fc018a5eb03e8f9a4e718690e559fe6fcc7))

## [6.3.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.3.0...v6.3.1) (2026-03-23)

### Bug Fixes

* issue with background color of actions column ([bf88543](https://github.com/DouglasNeuroInformatics/libui/commit/bf88543a8d542c80b6f9fdd331cf181d74bb38a5))
* issue with styling for grouped headers in DataTable ([a4c2aa2](https://github.com/DouglasNeuroInformatics/libui/commit/a4c2aa2d06735f2444ad3456cf38d8cbcc93660c))

## [6.3.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.2.1...v6.3.0) (2026-03-13)

### Features

* add combobox component and story ([0ed5367](https://github.com/DouglasNeuroInformatics/libui/commit/0ed536775e71fce55db9886b364f92f28c255035))
* add input group component ([9ad4480](https://github.com/DouglasNeuroInformatics/libui/commit/9ad4480103eae2890a07e8d56311984e3d0e593c))
* add pakages for combo box and input group ([e1e5526](https://github.com/DouglasNeuroInformatics/libui/commit/e1e552670064c7a4b0ba631d0a47ecf51e8e805d))
* add story for input group ([2c5e1ec](https://github.com/DouglasNeuroInformatics/libui/commit/2c5e1ec823501afd94fae37308124f205cb37900))
* format inputGroup story ([df33546](https://github.com/DouglasNeuroInformatics/libui/commit/df33546ec2ce590b4646f3bec9683fef59be9408))

### Bug Fixes

* add code rabbit change to input group button ([eaa1e59](https://github.com/DouglasNeuroInformatics/libui/commit/eaa1e5956e79f4f59e4f87f806fe49fe6f22030d))
* adjust size of comboBox button ([bfc31d7](https://github.com/DouglasNeuroInformatics/libui/commit/bfc31d7e0dff2a623cd37b690b108cd64e6bf916))
* fix render type issue ([faf3920](https://github.com/DouglasNeuroInformatics/libui/commit/faf392053ff4f70a5ec246312066910fa40d422e))
* remove redundant onclick method ([02df77b](https://github.com/DouglasNeuroInformatics/libui/commit/02df77b1a6cc9391d6fdf29e37355e3a46491ca7))
* separate combobox use hook from object assign export ([d9de35f](https://github.com/DouglasNeuroInformatics/libui/commit/d9de35f3c50bc927fb46102872f483748be6f083))
* type error in combobox ([b03fb23](https://github.com/DouglasNeuroInformatics/libui/commit/b03fb238aaead3a17a8b2de775afaad5b8090130))

## [6.2.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.2.0...v6.2.1) (2026-03-05)

### Bug Fixes

* issue where days of week in calendar are misaligned when month starts on Sunday ([50c4c34](https://github.com/DouglasNeuroInformatics/libui/commit/50c4c3474c722965988bb78bbd04d036fe948f28))

## [6.2.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.1.3...v6.2.0) (2026-02-26)

### Features

* add onRowDoubleClick function to data table props ([c4c23c6](https://github.com/DouglasNeuroInformatics/libui/commit/c4c23c6bd838504806dca242d7efd94fb13a158e))
* add rowDoubleClick method to datatablebody and add functionality to stories ([05b8cc6](https://github.com/DouglasNeuroInformatics/libui/commit/05b8cc67eb803b193f4ccd1d2d65389ad47f5678))
* add the onRowDoubleClick to the datatable and content definitions ([cfc9b0f](https://github.com/DouglasNeuroInformatics/libui/commit/cfc9b0f9a41ab08fbd3dde55e6be842867893ece))

## [6.1.3](https://github.com/DouglasNeuroInformatics/libui/compare/v6.1.2...v6.1.3) (2026-02-25)

### Bug Fixes

* automatically determine whether number radio field should be vertical or horizontal layout ([429bf60](https://github.com/DouglasNeuroInformatics/libui/commit/429bf60aae2e98fdaeea9c1fe4be93175b4c8b6a))
* update number field radio overflow styles ([927824f](https://github.com/DouglasNeuroInformatics/libui/commit/927824f6fff1906c75c4a7de201e8a333bd1a6b9))

## [6.1.2](https://github.com/DouglasNeuroInformatics/libui/compare/v6.1.1...v6.1.2) (2026-02-20)

### Bug Fixes

* typo ([eec80eb](https://github.com/DouglasNeuroInformatics/libui/commit/eec80eb402d687161c60c024c5f7cb079599f4a9))

## [6.1.1](https://github.com/DouglasNeuroInformatics/libui/compare/v6.1.0...v6.1.1) (2026-02-18)

### Bug Fixes

* add warning if multiple translators exist ([f0dfea2](https://github.com/DouglasNeuroInformatics/libui/commit/f0dfea29791deb5229cd5c0648227e7be5eb8d76))

## [6.1.0](https://github.com/DouglasNeuroInformatics/libui/compare/v6.0.0...v6.1.0) (2026-02-12)

### Features

* add columnBreakpoints option to DataTable ([a06a24a](https://github.com/DouglasNeuroInformatics/libui/commit/a06a24ae39110e3f88beedb7f421ebc458ec877d))
* add onRowClick option to DataTable ([0b6d221](https://github.com/DouglasNeuroInformatics/libui/commit/0b6d2217f9baf4b9c8393aa14da8c6663bec33b3))

## [6.0.0](https://github.com/DouglasNeuroInformatics/libui/compare/v5.0.2...v6.0.0) (2026-01-21)

### ⚠ BREAKING CHANGES

* Remove Accordion, AlertDialog, Avatar, Breadcrumb, Chart, Collapsible, Command, ContextMenu, Drawer, ErrorBoundary, ErrorFallback, LineGraph, MenuBar, Progress, Resizable, SpinnerIcon, Switch

### Features

* export tanstack table namespace ([fc22539](https://github.com/DouglasNeuroInformatics/libui/commit/fc2253952bbe8bfd566bbe9bdc2419f67642a9c3))

### Bug Fixes

* add react imports for types ([a5d7541](https://github.com/DouglasNeuroInformatics/libui/commit/a5d75412aa7b95efa21cf94a026e7cc2994239c7))

### Code Refactoring

* remove unused components ([1ca6032](https://github.com/DouglasNeuroInformatics/libui/commit/1ca6032864a2207ae40978d2f13fa040dff6356d))

## [5.0.2](https://github.com/DouglasNeuroInformatics/libui/compare/v5.0.1...v5.0.2) (2026-01-16)

### Bug Fixes

* react type error ([2a85904](https://github.com/DouglasNeuroInformatics/libui/commit/2a859048b7b2575e8a324c5079d1aae2e60423d7))

## [5.0.1](https://github.com/DouglasNeuroInformatics/libui/compare/v5.0.0...v5.0.1) (2026-01-14)

### Bug Fixes

* hide icon for long root errors using css container query with flex wrap solution ([661ae9e](https://github.com/DouglasNeuroInformatics/libui/commit/661ae9ed8b8620898f85747e5eb7785e381491bf))
* prevent icon in error message shrinking ([e5b905a](https://github.com/DouglasNeuroInformatics/libui/commit/e5b905a4214d00bd94816bf28f0d76fda12d2c3a))

## [5.0.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.9.1...v5.0.0) (2026-01-08)

### ⚠ BREAKING CHANGES

* DataTable has been completely rewritten

### Features

* implement new DataTable ([7311e00](https://github.com/DouglasNeuroInformatics/libui/commit/7311e0021c18ae7d2796c4d020582fea58ab4253))

## [4.9.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.9.0...v4.9.1) (2025-10-27)

### Bug Fixes

* add testid to destructive-action-dialog ([6a237b9](https://github.com/DouglasNeuroInformatics/libui/commit/6a237b9974da77c2c3c44ffcaf335469bfc69b16))
* radio field styling ([a2bed6a](https://github.com/DouglasNeuroInformatics/libui/commit/a2bed6aff72c34136235104482c0691557150731))

## [4.9.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.8.3...v4.9.0) (2025-10-27)

### Features

* allow description in boolean field ([688c9f8](https://github.com/DouglasNeuroInformatics/libui/commit/688c9f8c8c4fe94d90dc5d4692cfb1e38f653a57))

## [4.8.3](https://github.com/DouglasNeuroInformatics/libui/compare/v4.8.2...v4.8.3) (2025-10-07)

### Bug Fixes

* add rounding on sm viewport ([d5630d8](https://github.com/DouglasNeuroInformatics/libui/commit/d5630d87dcaa281839e2073eb0b117d4ab5104f9))
* increase animation duration by 100ms ([3b6e82c](https://github.com/DouglasNeuroInformatics/libui/commit/3b6e82c0f20b7de9ddf616576ca1f917d84d0a11))
* set min-width for sm viewport ([6d596c4](https://github.com/DouglasNeuroInformatics/libui/commit/6d596c4a9f10d2c2d29dda19f9a3414068f6a1b9))

## [4.8.2](https://github.com/DouglasNeuroInformatics/libui/compare/v4.8.1...v4.8.2) (2025-10-06)

### Bug Fixes

* recreate t function when resolved language changes ([d99ca97](https://github.com/DouglasNeuroInformatics/libui/commit/d99ca9769ad85eb03c65f8302d04dfc5b17ff6a7))

## [4.8.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.8.0...v4.8.1) (2025-10-01)

### Bug Fixes

* handle translator init in ssr environment ([c812e12](https://github.com/DouglasNeuroInformatics/libui/commit/c812e129df011c61fcca3f9491544586701165f9))

## [4.8.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.7.0...v4.8.0) (2025-09-10)

### Features

* add new subscribe option for form ([1521cc4](https://github.com/DouglasNeuroInformatics/libui/commit/1521cc4806f104bfde4f4727885eae90daad1a4e))

## [4.7.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.6.1...v4.7.0) (2025-08-24)

### Features

* add new destructive action usages ([3a31817](https://github.com/DouglasNeuroInformatics/libui/commit/3a31817aca4065cad2efdea94776bf3207cdd151))

## [4.6.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.6.0...v4.6.1) (2025-08-07)

### Bug Fixes

* allow params in destructive action ([3af5c2d](https://github.com/DouglasNeuroInformatics/libui/commit/3af5c2d107ab57e06b693c3e853aa7a7ec02d014))

## [4.6.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.5.1...v4.6.0) (2025-08-07)

### Features

* add useDestructiveAction and CoreProvider ([8ac9e0e](https://github.com/DouglasNeuroInformatics/libui/commit/8ac9e0ef6123ef910166ca5128b5f80e6e5baf77))

## [4.5.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.5.0...v4.5.1) (2025-07-12)

### Bug Fixes

* translator namespace type issue ([f6f69f6](https://github.com/DouglasNeuroInformatics/libui/commit/f6f69f6475f18c0c7e1db52a851b3a22c0bb317a))

## [4.5.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.4.1...v4.5.0) (2025-06-26)

### Features

* allow users to return an error from onSubmit in form ([496c956](https://github.com/DouglasNeuroInformatics/libui/commit/496c956bb8cb8971e4f63946c97c673da363f7be))

## [4.4.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.4.0...v4.4.1) (2025-05-30)

### Bug Fixes

* export data table ([b23bfa1](https://github.com/DouglasNeuroInformatics/libui/commit/b23bfa13ba068f21c31ce900d6bb760f7133126b))

## [4.4.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.3.0...v4.4.0) (2025-05-30)

### Features

* support zod v4 ([87d54f8](https://github.com/DouglasNeuroInformatics/libui/commit/87d54f8f9698106d250f32029d04e3ba5af09117))

## [4.3.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.2.1...v4.3.0) (2025-05-27)

### Features

* add new DataTable component using tanstack table ([46917e4](https://github.com/DouglasNeuroInformatics/libui/commit/46917e4dcf315f048f0a80327dd877fa4b459eb2))

## [4.2.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.2.0...v4.2.1) (2025-05-04)

### Bug Fixes

* allow html element ref to be null ([ef57237](https://github.com/DouglasNeuroInformatics/libui/commit/ef5723720601374085e0d5e0f0de6ce488879c64))
* form group spacing ([54397ef](https://github.com/DouglasNeuroInformatics/libui/commit/54397efa51e5fdeee24249f35e8806870acf0a11))
* form spacing ([8581bd9](https://github.com/DouglasNeuroInformatics/libui/commit/8581bd93cfb30c117a071eb72330ed5d3b2ded6d))
* set default button cursor to pointer ([d00545f](https://github.com/DouglasNeuroInformatics/libui/commit/d00545fdfc00eaf3b50f868100ec50abf53226bd))
* set onBeforeSubmit to null to prevent implicit handler in stories ([1318990](https://github.com/DouglasNeuroInformatics/libui/commit/13189902c77153c284036ae1d741a95596d1221b))
* set text-align in otp ([3387d0d](https://github.com/DouglasNeuroInformatics/libui/commit/3387d0d3466dc1e4c6c2f42a0681ac775c09e943))

## [4.2.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.1.1...v4.2.0) (2025-04-23)

### Features

* add OneTimePasswordInput ([44e4000](https://github.com/DouglasNeuroInformatics/libui/commit/44e400024d739e92d0566cc4cebf36f1301c4e17))

### Bug Fixes

* reset all error messages on language change ([3d1dd0e](https://github.com/DouglasNeuroInformatics/libui/commit/3d1dd0edf8572563ad6dfe27d7eb18ba6dd5c2c4))

## [4.1.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.1.0...v4.1.1) (2025-04-19)

### Bug Fixes

* rename beforeSubmit to onBeforeSubmit (forgot to follow convention) ([7a120df](https://github.com/DouglasNeuroInformatics/libui/commit/7a120dff7f8c782ca6687af1ff1b6ac4d6e17139))

## [4.1.0](https://github.com/DouglasNeuroInformatics/libui/compare/v4.0.2...v4.1.0) (2025-04-19)

### Features

* add beforeSubmit callback to form ([67710bf](https://github.com/DouglasNeuroInformatics/libui/commit/67710bf474fc99a95f4ea2441a1b0e279a5c7380))

### Bug Fixes

* add customStyles option to Form ([c98db6c](https://github.com/DouglasNeuroInformatics/libui/commit/c98db6c5556effe107260370dadf0fe08375cf08))
* add id to NumberFieldInput ([e311485](https://github.com/DouglasNeuroInformatics/libui/commit/e3114852566f9994f09a6afaa70cbd29839ba97d))
* allow inline optional inline translations ([a03d6ce](https://github.com/DouglasNeuroInformatics/libui/commit/a03d6ceca0fd10128d948e4f802d212ac4c72586))
* dialog styles ([b06902c](https://github.com/DouglasNeuroInformatics/libui/commit/b06902c7ae3751fd2d763067e7b5023686590fff))
* remove border color interop ([b802dcd](https://github.com/DouglasNeuroInformatics/libui/commit/b802dcd8cfedd813979379f8821ab71d49cbfdef))
* set cursor for Button ([2b122e5](https://github.com/DouglasNeuroInformatics/libui/commit/2b122e5be36ddd27767a1ff747d2f6d0e32aed20))

## [4.0.2](https://github.com/DouglasNeuroInformatics/libui/compare/v4.0.1...v4.0.2) (2025-04-04)

### Bug Fixes

* update styling for large button ([bb311da](https://github.com/DouglasNeuroInformatics/libui/commit/bb311da1f164331286383097444252294d66adc7))

## [4.0.1](https://github.com/DouglasNeuroInformatics/libui/compare/v4.0.0...v4.0.1) (2025-04-03)

### Bug Fixes

* more obvious hover effect for button ([d2779f4](https://github.com/DouglasNeuroInformatics/libui/commit/d2779f45b194a97914c8ceac4966e0dc8fb16729))

## [4.0.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.9.0...v4.0.0) (2025-04-01)

### ⚠ BREAKING CHANGES

* Tailwind v4 is now a peer dep
* React 19 now peer dependency

### Bug Fixes

* issue with storybook oklch color ([284ea2b](https://github.com/DouglasNeuroInformatics/libui/commit/284ea2b2bcd6fb92fb58d1bfb24e87308872bbec))

### Miscellaneous Chores

* update react to v19 ([6323136](https://github.com/DouglasNeuroInformatics/libui/commit/63231364295400fc838f47fb2264f416fb94d20e))
* update tailwindcss to v4 ([2f3580d](https://github.com/DouglasNeuroInformatics/libui/commit/2f3580d4745271515a0edde690215854f2937d5b))

## [3.9.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.7...v3.9.0) (2025-03-26)

### Features

* add arrows to first and last page buttons ([3b24cec](https://github.com/DouglasNeuroInformatics/libui/commit/3b24cecb9fedab7919cd03a2630750449eec1300))
* add first and last page buttons ([049f484](https://github.com/DouglasNeuroInformatics/libui/commit/049f484d3d5630f513b4814020abfdcb2d357d1c))
* add first and last page buttons translations ([f7e9c49](https://github.com/DouglasNeuroInformatics/libui/commit/f7e9c49e060e095e9799733efc49d7033281f7d0))

### Bug Fixes

* remove console log ([e7523a4](https://github.com/DouglasNeuroInformatics/libui/commit/e7523a43de57d10e0b37cd5e81947bb366d7390f))

## [3.8.7](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.6...v3.8.7) (2025-01-28)


### Bug Fixes

* sync language document attribute ([a3bd994](https://github.com/DouglasNeuroInformatics/libui/commit/a3bd994e5c4e547fb856db1996ce87e1ae9c531c))

## [3.8.6](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.5...v3.8.6) (2025-01-03)


### Bug Fixes

* use NoInfer in Form for certain props ([58f5597](https://github.com/DouglasNeuroInformatics/libui/commit/58f5597e7dfb9c830f79a974dbaba8bc1e992160))

## [3.8.5](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.4...v3.8.5) (2025-01-01)


### Bug Fixes

* closes [#42](https://github.com/DouglasNeuroInformatics/libui/issues/42) ([0731080](https://github.com/DouglasNeuroInformatics/libui/commit/07310805ff1c08e165f2597c226194166797d468))
* closes [#43](https://github.com/DouglasNeuroInformatics/libui/issues/43) ([234d854](https://github.com/DouglasNeuroInformatics/libui/commit/234d854f6f6201aba85ecc008a9653a529553891))

## [3.8.4](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.3...v3.8.4) (2025-01-01)


### Bug Fixes

* add wait cursor overlay for suspend ([814355d](https://github.com/DouglasNeuroInformatics/libui/commit/814355d80071bfdde171b6c4f35798212691fec5))
* delay ([96486ce](https://github.com/DouglasNeuroInformatics/libui/commit/96486cefe233e99102e068c6b9a22640adadfcc1))

## [3.8.3](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.2...v3.8.3) (2025-01-01)


### Bug Fixes

* reset form after submit ([ce8497c](https://github.com/DouglasNeuroInformatics/libui/commit/ce8497cc09ec5e046468b12c0c320852db9296e5))

## [3.8.2](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.1...v3.8.2) (2024-12-31)


### Bug Fixes

* set minSubmitTime to 0 if !suspendWhileSubmitting ([c6fe59f](https://github.com/DouglasNeuroInformatics/libui/commit/c6fe59f418a7720834410488a288ef9912da0658))

## [3.8.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.8.0...v3.8.1) (2024-12-31)


### Bug Fixes

* button width in form ([f1ae125](https://github.com/DouglasNeuroInformatics/libui/commit/f1ae1252e6339df92c5091a3774182762bae9223))

## [3.8.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.6...v3.8.0) (2024-12-31)


### Features

* add suspendOnSubmitting ([9172867](https://github.com/DouglasNeuroInformatics/libui/commit/9172867f11a53bd26f12ee74dc886c4dbebf4d5a))

## [3.7.6](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.5...v3.7.6) (2024-12-30)


### Bug Fixes

* initial value in date field ([e23791b](https://github.com/DouglasNeuroInformatics/libui/commit/e23791b76c8f205b38626f6428fca2da157418ec))
* issues with number record field ([76a4c5b](https://github.com/DouglasNeuroInformatics/libui/commit/76a4c5b01432ea333f3c88d729a50294f30e5fbb))
* issues with record array field ([731457b](https://github.com/DouglasNeuroInformatics/libui/commit/731457bf21d3cf020352a9f2a9da9575b1f84f57))

## [3.7.5](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.4...v3.7.5) (2024-12-23)


### Bug Fixes

* issue where initial values are not set for composite fields ([816e5a6](https://github.com/DouglasNeuroInformatics/libui/commit/816e5a6fdbabc36dfe6ca0e4fed4deeec2293788))

## [3.7.4](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.3...v3.7.4) (2024-12-20)


### Bug Fixes

* boolean field not being unchecked on reset ([e29d2ea](https://github.com/DouglasNeuroInformatics/libui/commit/e29d2ea036a2a9249cf9d6406af3fa2cf9f5e798))
* initial values no longer resets form ([a2c443e](https://github.com/DouglasNeuroInformatics/libui/commit/a2c443ef5d1b2342a6e37682087edac01fa10863))

## [3.7.3](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.2...v3.7.3) (2024-11-28)


### Bug Fixes

* record array initial values issue ([e1e9201](https://github.com/DouglasNeuroInformatics/libui/commit/e1e9201424835953c5553ca4fceb158000310c87))

## [3.7.2](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.1...v3.7.2) (2024-11-16)


### Bug Fixes

* allow array of themes ([461e138](https://github.com/DouglasNeuroInformatics/libui/commit/461e1383590df905d51a2c1718ff2fb5cb722012))
* rename libuiInclude ([045ecfd](https://github.com/DouglasNeuroInformatics/libui/commit/045ecfd39e4a84a376ec62a18c2aff5c61f0ccce))

## [3.7.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.7.0...v3.7.1) (2024-11-16)


### Bug Fixes

* add libui include ([c8c7e71](https://github.com/DouglasNeuroInformatics/libui/commit/c8c7e71cdf67e8d9aab17be34135cd2433302a50))

## [3.7.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.6...v3.7.0) (2024-10-29)


### Features

* add additional button option to form ([23d20de](https://github.com/DouglasNeuroInformatics/libui/commit/23d20de6517add801c1ecbc15cd204ce16fc37a4))

## [3.6.6](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.5...v3.6.6) (2024-10-21)


### Bug Fixes

* useEffect for initialValues ([5b89d3d](https://github.com/DouglasNeuroInformatics/libui/commit/5b89d3d5ede1b070ffc9aacdf9b471dfeb9fbeb6))

## [3.6.5](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.4...v3.6.5) (2024-10-19)


### Bug Fixes

* add use client directive ([15e6ce5](https://github.com/DouglasNeuroInformatics/libui/commit/15e6ce56b031f4e5fab361b96b2bdb23bcf9f128))

## [3.6.4](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.3...v3.6.4) (2024-10-18)


### Bug Fixes

* add min width for strength bar password ([86fb839](https://github.com/DouglasNeuroInformatics/libui/commit/86fb839dc3ee0e7314c6f44fb97c55ad94647d20))

## [3.6.3](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.2...v3.6.3) (2024-10-17)


### Bug Fixes

* center items in dropzone ([f598988](https://github.com/DouglasNeuroInformatics/libui/commit/f5989885e44f08db39f4a034c37e747287a402df))

## [3.6.2](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.1...v3.6.2) (2024-10-17)


### Bug Fixes

* add className option to FileDropzone ([7a9619d](https://github.com/DouglasNeuroInformatics/libui/commit/7a9619d24b82f659b758bfb2cdba371524d7fd31))
* adjust dropzone styles and add options ([91f7e24](https://github.com/DouglasNeuroInformatics/libui/commit/91f7e2408fc9f4b6268f2c952d5dfc60e3654bd4))

## [3.6.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.6.0...v3.6.1) (2024-10-16)


### Bug Fixes

* useLayoutEffect for form initial values ([47d9e65](https://github.com/DouglasNeuroInformatics/libui/commit/47d9e65e089b6c755dd5a665d337b1bf64110e4a))

## [3.6.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.5.3...v3.6.0) (2024-10-16)


### Features

* add chart ([3ce94e6](https://github.com/DouglasNeuroInformatics/libui/commit/3ce94e6a6bce34ae4906b4eaeddf947de5a758a5))


### Bug Fixes

* issue where initialValues change does not trigger rerender of form ([77a6dc2](https://github.com/DouglasNeuroInformatics/libui/commit/77a6dc2062cfd2e5e82573657cb1918317cd0174))
* set initial values on change ([e160616](https://github.com/DouglasNeuroInformatics/libui/commit/e160616a03c0f372d716ff965749bc3bcecad3d2))

## [3.5.3](https://github.com/DouglasNeuroInformatics/libui/compare/v3.5.2...v3.5.3) (2024-10-09)


### Bug Fixes

* bump deps ([90db362](https://github.com/DouglasNeuroInformatics/libui/commit/90db362a89f8afa16b032ee34a10674cf8361378))

## [3.5.2](https://github.com/DouglasNeuroInformatics/libui/compare/v3.5.1...v3.5.2) (2024-10-07)


### Bug Fixes

* sheet overlay ([0af7433](https://github.com/DouglasNeuroInformatics/libui/commit/0af74333a0ffca7d6ee0b428eadb7ce6a51230c6))

## [3.5.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.5.0...v3.5.1) (2024-10-02)


### Bug Fixes

* add controlled option to tooltip ([b1d13a9](https://github.com/DouglasNeuroInformatics/libui/commit/b1d13a99e32eb88e47871ea13fcd18ec639c204a))

## [3.5.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.4.2...v3.5.0) (2024-10-01)


### Features

* add acceptedFileTypes arg to fileDropzone ([71533e6](https://github.com/DouglasNeuroInformatics/libui/commit/71533e6f862b2a173a6710bc7b0d1d1a3211ef96))
* add default story for fileDropzone ([07bc06b](https://github.com/DouglasNeuroInformatics/libui/commit/07bc06bb7d2168a25413ee71701b4b647231b264))
* add FileDropzone ([b11a8f6](https://github.com/DouglasNeuroInformatics/libui/commit/b11a8f65589528cd9760b69070adcc1479ae3f6b))
* added dashed border ([648da8e](https://github.com/DouglasNeuroInformatics/libui/commit/648da8eed322fa965c513518f7b81988d291c5e6))
* added dropzone translations to libui ([e0e27d6](https://github.com/DouglasNeuroInformatics/libui/commit/e0e27d652cce8bff7b8631b483e2732527effaeb))
* being fileDropzone creation ([9b1806e](https://github.com/DouglasNeuroInformatics/libui/commit/9b1806ea089c514d61567e30dd11776e427534b2))
* create basic story for fileDropzone ([56268e2](https://github.com/DouglasNeuroInformatics/libui/commit/56268e2938e3a4e053698a872fdbce7a6fef90f0))
* fileDropzone implementation from databank ([2c92dcb](https://github.com/DouglasNeuroInformatics/libui/commit/2c92dcbd76577cb3b4c6b5cf4bae7e3724bae3a6))
* switch dashed border styling to fileDropzone component from story ([e8b9b90](https://github.com/DouglasNeuroInformatics/libui/commit/e8b9b909e6e4d85542f3f625a7796398c88486fb))


### Bug Fixes

* change testids to camel case ([bda5626](https://github.com/DouglasNeuroInformatics/libui/commit/bda56264a5613ae6710ce0449d6bb952d2f9d282))
* fix capitilization of FileDropzone component ([de0c905](https://github.com/DouglasNeuroInformatics/libui/commit/de0c90581bae6bb123ac69afbb5d70cb147659a4))
* update lucide react ([c90aa9d](https://github.com/DouglasNeuroInformatics/libui/commit/c90aa9da16000b14b01e59cecfe628f138e03e8b))
* use new translation system ([9724f6a](https://github.com/DouglasNeuroInformatics/libui/commit/9724f6a62e57ec6843ad082723c9ca8a04c28ee8))

## [3.4.2](https://github.com/DouglasNeuroInformatics/libui/compare/v3.4.1...v3.4.2) (2024-09-30)


### Bug Fixes

* issue where ActionDropdown is not disabled ([9a8e2ce](https://github.com/DouglasNeuroInformatics/libui/commit/9a8e2ce3d5bea46b822037b6a0f4e6aa7574af9e))

## [3.4.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.4.0...v3.4.1) (2024-09-27)


### Bug Fixes

* use flex for field group ([cf4d0fc](https://github.com/DouglasNeuroInformatics/libui/commit/cf4d0fcc5865ef51d916d666ffd965875583666c))

## [3.4.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.3.0...v3.4.0) (2024-09-27)


### Features

* add data-field-group prop to form ([5712a35](https://github.com/DouglasNeuroInformatics/libui/commit/5712a354f3680d9451521fe06e1915c7b993e3ed))
* add fieldsFooter option ([05e3999](https://github.com/DouglasNeuroInformatics/libui/commit/05e399998e3a02f0138862c269fee3914058ec49))

## [3.3.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.2.0...v3.3.0) (2024-09-20)


### Features

* add tailwind theme extend feature ([6c342dd](https://github.com/DouglasNeuroInformatics/libui/commit/6c342dd9062cf7e033d519020c1c6bcf79c15660))


### Bug Fixes

* add data props ([80b20d9](https://github.com/DouglasNeuroInformatics/libui/commit/80b20d9e10cbdf45746443d06d2510003c008834))

## [3.2.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.1.5...v3.2.0) (2024-09-18)


### Features

* add useLocalStorage ([74a0a75](https://github.com/DouglasNeuroInformatics/libui/commit/74a0a7599216ee9e26e856fd27c655cc530c82bf))

## [3.1.5](https://github.com/DouglasNeuroInformatics/libui/compare/v3.1.4...v3.1.5) (2024-09-17)


### Bug Fixes

* add slider props ([1a5e64c](https://github.com/DouglasNeuroInformatics/libui/commit/1a5e64ce4055a64f7c38b6236f6e20c79df2adda))

## [3.1.4](https://github.com/DouglasNeuroInformatics/libui/compare/v3.1.3...v3.1.4) (2024-09-17)


### Bug Fixes

* pass through data props to action dropdown ([ed1b5e6](https://github.com/DouglasNeuroInformatics/libui/commit/ed1b5e6a3642e95d314d450d4b70a6da7f084290))

## [3.1.3](https://github.com/DouglasNeuroInformatics/libui/compare/v3.1.2...v3.1.3) (2024-09-17)


### Bug Fixes

* allow passing data props to client table ([d9ff83e](https://github.com/DouglasNeuroInformatics/libui/commit/d9ff83ecca210e8e2f7bdb8b16546f845a883a40))

## [3.1.2](https://github.com/DouglasNeuroInformatics/libui/compare/v3.1.1...v3.1.2) (2024-09-17)


### Bug Fixes

* add option to data-cy in select field ([a0b03f4](https://github.com/DouglasNeuroInformatics/libui/commit/a0b03f42d82f4c5d8bd000ac8455b57001970a92))

## [3.1.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.1.0...v3.1.1) (2024-09-17)


### Bug Fixes

* add data-cy prop for select item ([6f00959](https://github.com/DouglasNeuroInformatics/libui/commit/6f009592b5f5e8c37e3d631fb67fab115074e6de))

## [3.1.0](https://github.com/DouglasNeuroInformatics/libui/compare/v3.0.1...v3.1.0) (2024-09-10)


### Features

* accept args in translate ([01f6d57](https://github.com/DouglasNeuroInformatics/libui/commit/01f6d57e508ab4dfc54e2c151252a443a6f0ad81))

## [3.0.1](https://github.com/DouglasNeuroInformatics/libui/compare/v3.0.0...v3.0.1) (2024-09-10)


### Bug Fixes

* export i18n ([66b550e](https://github.com/DouglasNeuroInformatics/libui/commit/66b550e4bb43831986dce0d62936dc438ffcf39a))

## [3.0.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.11.0...v3.0.0) (2024-09-09)


### ⚠ BREAKING CHANGES

* v3.0

### Features

* v3.0 ([62087a4](https://github.com/DouglasNeuroInformatics/libui/commit/62087a4a430456e59cd46430a551586c8b7679f1))

## [2.11.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.10.0...v2.11.0) (2024-09-05)


### Features

* add statistic card component ([a32e8d3](https://github.com/DouglasNeuroInformatics/libui/commit/a32e8d34d9cd2941f806490b92fb454241d86fac))
* implement disabled feature ([9d6bfc3](https://github.com/DouglasNeuroInformatics/libui/commit/9d6bfc3b054529558dc371b1c69a564179c6b980))


### Bug Fixes

* issue with MenuBar requiring type assertion ([04c7848](https://github.com/DouglasNeuroInformatics/libui/commit/04c7848f7b08a4463069a68105b534fd7bc259dd))

## [2.10.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.9.3...v2.10.0) (2024-08-16)


### Features

* allow floating point and negative values for number field ([23c980b](https://github.com/DouglasNeuroInformatics/libui/commit/23c980bb41eeadfe8ba3cb90ad22371721890a2c))

## [2.9.3](https://github.com/DouglasNeuroInformatics/libui/compare/v2.9.2...v2.9.3) (2024-08-15)


### Bug Fixes

* use libjs parseNumber for form field and set SAFE_INTEGER defaults ([86be3d6](https://github.com/DouglasNeuroInformatics/libui/commit/86be3d69f26b757f3eb22582409e2d84798d0703))

## [2.9.2](https://github.com/DouglasNeuroInformatics/libui/compare/v2.9.1...v2.9.2) (2024-08-13)


### Bug Fixes

* set zod as peer dependency ([9035595](https://github.com/DouglasNeuroInformatics/libui/commit/9035595070cc83105d9b4bac663198c00119ebb1))

## [2.9.1](https://github.com/DouglasNeuroInformatics/libui/compare/v2.9.0...v2.9.1) (2024-08-10)


### Bug Fixes

* lower required zod version to 3.23.6 ([e074f87](https://github.com/DouglasNeuroInformatics/libui/commit/e074f87b91effddfb6e10a6ee19c434642f8b8c7))

## [2.9.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.8.2...v2.9.0) (2024-08-07)


### Features

* implement placeholder for string field ([87a0a57](https://github.com/DouglasNeuroInformatics/libui/commit/87a0a57491231d1a9eb284c5d46829d3f2164f1a))


### Bug Fixes

* reduce opacity of placeholder text ([d02c388](https://github.com/DouglasNeuroInformatics/libui/commit/d02c388900b3292103e7e559d1ac1a4f2f7de54f))

## [2.8.2](https://github.com/DouglasNeuroInformatics/libui/compare/v2.8.1...v2.8.2) (2024-07-19)


### Bug Fixes

* set global scrollbar width to thin ([60bfdd3](https://github.com/DouglasNeuroInformatics/libui/commit/60bfdd3001aa4a2823fe5671757cd667244061ed))

Changelog

## [2.8.1](https://github.com/DouglasNeuroInformatics/libui/compare/v2.8.0...v2.8.1) (2024-07-09)


### Bug Fixes

* password strength meter with a strength of zero ([4f6eec9](https://github.com/DouglasNeuroInformatics/libui/commit/4f6eec92429abb6717d6cf289c84cc6817c45402))

## [2.8.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.7.0...v2.8.0) (2024-07-09)


### Features

* add new password strength bar ([d64ec27](https://github.com/DouglasNeuroInformatics/libui/commit/d64ec27f0f8cb9be273cef43a2233b1b46b85eb1))

## [2.7.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.6.4...v2.7.0) (2024-07-09)


### Features

* add support for multiple error messages ([4c04cc9](https://github.com/DouglasNeuroInformatics/libui/commit/4c04cc965b454ebc4c7a6189c4464f4e42373371))

## [2.6.4](https://github.com/DouglasNeuroInformatics/libui/compare/v2.6.3...v2.6.4) (2024-07-02)


### Bug Fixes

* adjust container padding ([5f172a2](https://github.com/DouglasNeuroInformatics/libui/commit/5f172a216be6cc4f0a85a417e8edadb63cafe472))

## [2.6.3](https://github.com/DouglasNeuroInformatics/libui/compare/v2.6.2...v2.6.3) (2024-07-02)


### Bug Fixes

* incorrectly placed screens property ([57ba546](https://github.com/DouglasNeuroInformatics/libui/commit/57ba546e8aa7886ff81a9420db13ed685770293b))

## [2.6.2](https://github.com/DouglasNeuroInformatics/libui/compare/v2.6.1...v2.6.2) (2024-07-02)


### Bug Fixes

* increase container padding ([9f7c2f9](https://github.com/DouglasNeuroInformatics/libui/commit/9f7c2f95b8c1394275b244c82bdebd4a985a8c7f))

## [2.6.1](https://github.com/DouglasNeuroInformatics/libui/compare/v2.6.0...v2.6.1) (2024-06-27)


### Bug Fixes

* reduce container padding for very small screens ([351affa](https://github.com/DouglasNeuroInformatics/libui/commit/351affa3e25e47a66516d7d19368589f1e5e29af))

## [2.6.0](https://github.com/DouglasNeuroInformatics/libui/compare/v2.5.3...v2.6.0) (2024-06-23)


### Features

* add disableAutoPrefix to NumberField ([9c6a38b](https://github.com/DouglasNeuroInformatics/libui/commit/9c6a38bb0a7eacbb1df79a59f045fda014f0c6fa))


### Bug Fixes

* typo in form test ([4e971e6](https://github.com/DouglasNeuroInformatics/libui/commit/4e971e6624a6c72a7abd18e078836dee3deefb50))
* typo in i18n isPlainObject usage ([0429016](https://github.com/DouglasNeuroInformatics/libui/commit/0429016cc8bda9189a2c1406bbd53ef2e7d61fab))

## [1.5.0](https://github.com/DouglasNeuroInformatics/libui/compare/v1.4.0...v1.5.0) (2024-03-16)


### Features

* add array value ([89a4db9](https://github.com/DouglasNeuroInformatics/libui/commit/89a4db9e2b03dd1576eac0a6af6ff07c386d80a4))
* add autofocus option to popover content ([9f7914c](https://github.com/DouglasNeuroInformatics/libui/commit/9f7914c239e6449a59941d49d4cca08404f38d7a))
* add dynamic field ([5306d12](https://github.com/DouglasNeuroInformatics/libui/commit/5306d127dd79b73bfcd9778a3d0e79792e2ccf2d))
* add form ([9c0da7e](https://github.com/DouglasNeuroInformatics/libui/commit/9c0da7e535fb290d42ae981ddcd52bd88c5a943d))
* add form fields component ([69f0f9d](https://github.com/DouglasNeuroInformatics/libui/commit/69f0f9d16f573017b8a808a0e821910b3317fcef))
* add numeric field ([d103f92](https://github.com/DouglasNeuroInformatics/libui/commit/d103f92aecfa61efd94096c7e7bacabdd0c6c7f0))
* add options field ([c63ea1b](https://github.com/DouglasNeuroInformatics/libui/commit/c63ea1bb9d8dd801a750bc0f5ae71d1289107612))
* add primitive field ([0ecbe37](https://github.com/DouglasNeuroInformatics/libui/commit/0ecbe377aacb23e7587ea1e324dbb1998abb34cd))
* add slider ([179d33a](https://github.com/DouglasNeuroInformatics/libui/commit/179d33a33d3163e4a4fa21b6a02f9a2f24f05511))
* add static field ([6445cd2](https://github.com/DouglasNeuroInformatics/libui/commit/6445cd21d67d080fa7f475bd69ee27a9744b8e70))
* add text field ([0444181](https://github.com/DouglasNeuroInformatics/libui/commit/0444181644c672e40201b2e7b93a64460c44335d))


### Bug Fixes

* issue where cannot select date twice ([38bd5b4](https://github.com/DouglasNeuroInformatics/libui/commit/38bd5b410c0a13b7826c0c1facd28c5a1ff345f3))
* set autocomplete to off ([36cd867](https://github.com/DouglasNeuroInformatics/libui/commit/36cd86714fac82ea82c468e2312a1896ad4d7f5b))
* use forward ref for date picker ([2c792ac](https://github.com/DouglasNeuroInformatics/libui/commit/2c792acce4a1ddbb4a8cf3d7a0066881243181f6))

## [1.4.0](https://github.com/DouglasNeuroInformatics/libui/compare/v1.3.0...v1.4.0) (2024-03-15)


### Features

* add binary field ([9e38ae4](https://github.com/DouglasNeuroInformatics/libui/commit/9e38ae47a57359d36e552310213fc6d1016563df))
* add date field ([28b70a5](https://github.com/DouglasNeuroInformatics/libui/commit/28b70a5511af4ad499922c5d605769a4dbfe4f20))
* add dropdown menu ([5911b80](https://github.com/DouglasNeuroInformatics/libui/commit/5911b80b94a7dc8a504ba3f1d7771d9b2e14b03f))
* add language toggle ([208cda6](https://github.com/DouglasNeuroInformatics/libui/commit/208cda6b2b842f8e38736d6dbf3ca693fd319a9f))
* add theme toggle ([09e6d89](https://github.com/DouglasNeuroInformatics/libui/commit/09e6d89bc9de831291a6931ce10e68bf160af508))


### Bug Fixes

* fix docs background color ([f35b753](https://github.com/DouglasNeuroInformatics/libui/commit/f35b7537b1ba284dd5d92d55d37f9f56e610cdf4))
* setup radio field ([a9639c5](https://github.com/DouglasNeuroInformatics/libui/commit/a9639c5b9c5985ab718d21a1f9410c380fe2110f))
* storybook theme icon size ([079153d](https://github.com/DouglasNeuroInformatics/libui/commit/079153d1b484e1c61e45b074d5251268ffee5151))

## [1.3.0](https://github.com/DouglasNeuroInformatics/libui/compare/v1.2.0...v1.3.0) (2024-03-14)


### Features

* add avatar ([499f2b9](https://github.com/DouglasNeuroInformatics/libui/commit/499f2b9c81d2583ecf266f6680feb4aae6d59e4d))
* add badge ([a43d492](https://github.com/DouglasNeuroInformatics/libui/commit/a43d4920669c1bac23acf0fc22cb7e849eae403a))
* add card ([1457bff](https://github.com/DouglasNeuroInformatics/libui/commit/1457bff0097fff8f2f30f3b5154021114e012fc0))
* add checkbox ([bb5c229](https://github.com/DouglasNeuroInformatics/libui/commit/bb5c229f5babddf1bca47e3ddef63c40b63bdaa8))
* add date picker ([9d3f159](https://github.com/DouglasNeuroInformatics/libui/commit/9d3f159febed5bb9b79922f199f78569f4c3ec66))
* add popover ([95f646d](https://github.com/DouglasNeuroInformatics/libui/commit/95f646dd9700084d0e0a5f333eca633dc0b4887d))
* add radio group ([2b22337](https://github.com/DouglasNeuroInformatics/libui/commit/2b22337ef95d1be9c5e82417a757e0659461a16d))
* add scroll area ([630ecef](https://github.com/DouglasNeuroInformatics/libui/commit/630ecef1d80e1d5d857d5cb47f5a2acaeba3af12))
* add select ([9a25d23](https://github.com/DouglasNeuroInformatics/libui/commit/9a25d23d9eb2323b73774c753311a182ca813a39))
* add separator ([8c5db8d](https://github.com/DouglasNeuroInformatics/libui/commit/8c5db8d6ee83a13d7596a14e27e07ccf5bf85363))
* add switch ([fd6f50d](https://github.com/DouglasNeuroInformatics/libui/commit/fd6f50d2d4d5ab5b3f8f6f96902c1a3094c15bc2))
* add tabs ([b71f41b](https://github.com/DouglasNeuroInformatics/libui/commit/b71f41b943864488938cb027ffacca38584ab168))
* add text area ([41f6fa4](https://github.com/DouglasNeuroInformatics/libui/commit/41f6fa49155bd3abeb62dd4767e360e9dc0cccd0))
* add tooltip ([867ef5a](https://github.com/DouglasNeuroInformatics/libui/commit/867ef5ac45a36b9bbfb2b93a330b5ad80fe2d61a))

## [1.2.0](https://github.com/DouglasNeuroInformatics/libui/compare/v1.1.0...v1.2.0) (2024-03-14)


### Features

* add arrow toggle ([db81d44](https://github.com/DouglasNeuroInformatics/libui/commit/db81d444baba745ad17288b4fd0fc60b4a866ba0))
* add options to use session storage ([46e8cff](https://github.com/DouglasNeuroInformatics/libui/commit/46e8cff73766144f976b66931ca66558086d90cb))


### Bug Fixes

* remove deprecated calls ([9640e2d](https://github.com/DouglasNeuroInformatics/libui/commit/9640e2d5ed1a65d399e567ccf7c0f5012f05d758))


### Reverts

* setup storybook testing ([4cebb00](https://github.com/DouglasNeuroInformatics/libui/commit/4cebb004e8e72974ed27fad6192aaa81a2534fd4))

## [1.1.0](https://github.com/DouglasNeuroInformatics/libui/compare/v1.0.0...v1.1.0) (2024-03-13)

### Features

- add accordion ([a06bde1](https://github.com/DouglasNeuroInformatics/libui/commit/a06bde192bf7de0e8eff4a073ebfcbedd9eda8ce))

## 1.0.0 (2024-03-13)

### Features

- initial release
