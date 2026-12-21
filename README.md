# Coffee by Aroma

Explore how volatile compounds distinguish the Arabica and Robusta samples in one GC–MS/MS study.

[Open the study in the library](https://kogason2010.github.io/notes/coffee-aroma/) · [Source publication 01-01123-EN](https://www.shimadzu.com/an/sites/shimadzu.com.an/files/pim/pim_document_file/applications/application_note/26499/an_01-01123-en.pdf)

An independent educational companion to Shimadzu Application News. This project is unaffiliated with Shimadzu Corporation.

## Explore

- Select Vial, Fiber and Inlet to follow headspace solid-phase microextraction. The animation is schematic and does not encode real sampling times.
- Scrub the 35 min GC oven program, or press Run to follow the two holds and ramp.
- Choose an aroma compound to see its monitored ion pair. Select a held-out Arabica brand to replay the published call and inspect which other brands were in training.

N. Maeshima et al., Shimadzu 01-01123-EN, Tables 1–4 and Figs. 4, 7 and 8 supply the method, transitions and scores. The scores have no stated probability interpretation. All four holdouts were Arabica, so this exercise cannot evaluate performance on unseen Robusta or blends.

## Run locally

Open `index.html` directly or run `python -m http.server 8000` in this folder. The study has no build step. Three.js and its MIT license are in `vendor/`. The original publication opens separately.

- **Tour** plays from the current chapter. **Loop** visits every chapter and selected examples, then repeats. Use **D** for Tour, **L** for Loop and **Escape** to stop.
- Drag the specimen or use the arrow keys while it has focus. Use **Home** to reset its pose. Reduced motion and an icon fallback for browsers without WebGL are supported.
- Run `node --test tests/study.test.mjs` to check the data and controls.

The [portfolio](https://github.com/kogason2010/kogason2010.github.io) bundles this repository under `os/apps/coffee-aroma/`. Make source edits here. The portfolio's app sync copies the published files from the default branch.
