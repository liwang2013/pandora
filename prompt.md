# Pandora

Build a web app called "Procedural 3D Theme World Generator: Pandora Edition". Its product quality, interaction design and visual polish should match the Procedural City Generator in OpenAI's official Showcase.

## Tasks and requirements

### 1. Research before designing
- Research OpenAI's Procedural City Generator online: full-screen 3D viewport, floating editor panel on the right, dropdown settings, icon-style view switchers, a dedicated lighting section, and the feel of a game-engine editor.
- Research "Pandora – The World of Avatar" at Disney's Animal Kingdom: the Valley of Mo'ara, the floating mountains, the day-to-night change, and the camera feel of Flight of Passage and Na'vi River Journey.
- If you cannot go online, design from your own knowledge and flag unverified details.

### 2. Spatial and visual identity
Nature is the protagonist here, not a city:
- **Floating mountains:** rock masses of varied size, broad on top and tapering below, capped with vegetation, trailing vines and roots, joined by natural stone arches, with waterfalls dissolving into mist.
- **The valley:** winding paths, layered rainforest, alien plants in original forms (umbrella, spiral, bladder-like), streams and shallow pools, drifting luminous seeds.
- **Bioluminescent ecology:** the core attraction. At night, plants, moss, ground patterns and water glow cyan-blue, violet and magenta, and light ripples outward where you walk or click.
- **Traces of people:** original totems, a drum circle plaza, and remains of old industrial structures reclaimed by vines.
- **Day-to-night transition:** a clear, humid rainforest by day, gradually lighting up at dusk, a glowing world at night. The transition must be continuous and smooth.

### 3. Procedural generation and real-time interaction
- Use Three.js / WebGL. Generate all terrain, rocks, plants, water, materials and particles in code (noise, L-systems, instancing, custom shaders), with no external models or online textures. Use post-processing bloom for glow.
- Floating control panel, every change applied live:
  - Landform: floating mountain count, altitude, size variation, waterfall strength, terrain roughness
  - Ecology: vegetation density, species diversity, water-to-greenery ratio
  - Bioluminescence: intensity, palette, pulse rhythm, interaction ripple radius
  - Atmosphere: time-of-day slider (with auto play), fog, floating spores, rain
  - Lighting: exposure, ambient fill, key light power and height
  - Camera: overhead, orbit, valley walk, aerial flight (weaving between floating mountains), river drift (low view into a glowing cave), auto tour
  - Random seed and one-click regenerate
- The camera must not snap back after manual control, and the scene must fill the viewport. Offer quality levels to keep it smooth.

### 4. Self-verification and iteration
Start a local server and check in a browser: the page renders, the console has no errors, day, dusk and night are each screenshotted and reviewed, night is neither blown out nor crushed to black, the flight camera does not pass through rock, every parameter responds live, the same seed reproduces the same result, target 45+ FPS. Fix problems yourself, with at most 2–3 iteration rounds.

## Execution constraints and delivery
Decide the tech stack and project structure yourself. Do not stop to ask questions or wait for confirmation. Finish with a short report: design decisions, implemented ecological features and parameters, issues found in self-testing and remaining limitations, and how to run and access the app locally.