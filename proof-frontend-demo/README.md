# Proof front-end demo

Open `index.html` or serve this directory locally with Python. The demo has no package dependencies.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:4173/). Run the command from this directory.

## Walk through the demo

1. Use **Start a campaign** to generate a sample draft, edit it and publish it. Your campaign begins at zero.
2. Complete a simulated reservation as **Account A**. Open the proof page and check that the count is **1**.
3. Return to the release and try again. Proof says **You’ve already reserved** and the count remains **1**.
4. Use the account control to switch to **Account B**. Reserve again and verify **2** on the proof page and Demand Board.

The demo features three fictional startup campaigns and founders. **Briefroom** turns client voice notes into project briefs, **Seatwork** helps creators presell workshops, and **Last Table** helps restaurants refill cancelled tables. Each campaign has a specific paid offer, planned pilot, test deposit and labeled sample counts. Custom campaigns and simulated reservations are saved in local browser storage for this origin. The copy action copies the current proof URL. The data for custom campaigns lives in the browser where the campaign was created. Checkout and draft generation are front-end simulations.

## Design reference and artwork

The A24 Shop inspired the restrained black-and-white interface and the way colorful products stand on their own in a light catalog. Proof uses its own layout, typography, startup campaigns and artwork. [A24 Shop](https://shop.a24films.com/)

The three photos were generated with the built-in ImageGen tool. The finished assets and their prompts are listed below.

- `assets/briefroom-cutout.png` — “Use case: product-mockup. A bright premium ecommerce catalog packshot for Briefroom, a fictional app that turns a voice note into a creative brief. Show a closed vivid vermilion-orange thin software packaging sleeve standing upright behind a silver tablet angled slightly in 3/4 view. On the tablet screen a crisp ivory product UI, a vivid vermilion audio waveform and a neat column of gray mock text lines, no legible words. One small white 3.5mm microphone next to the tablet only if room. Main object group centered, tightly arranged as a single catalog product, fully visible with even clear padding at all edges. Soft high-key studio light, saturated but natural color, true transparent background with real alpha, no physical floor, no scenery, no flat gray background, no watermark, no typography on case except the word Briefroom if neatly printed small. Keep any grounding shadow very faint and contained. Landscape 3:2 framing.”
- `assets/seatwork-cutout.png` — “Use case: product-mockup. Bright ecommerce catalog packshot for fictional Seatwork, software for selling workshop seats. A single coherent small arrangement of an electric royal-blue ticket holder and three butter-yellow event tickets tucked through the top or fanned next to it. Premium thick uncoated paper, minimal geometric holes and printed blue lines, short text Seatwork on front in small perfectly readable type if any. Centered slightly angled three-quarter top view, enough breathing room, all pieces visible as a coherent cutout product. Art direction is a premium independent shop product photo with saturated cobalt and yellow, crisp high-key light, subtle contact shadow only. True transparent background, complete alpha outside the objects, no floor, blank rectangular backdrop, people, other props, logos or watermark. Landscape 3:2 framing.”
- `assets/last-table-cutout.png` — “Use case: product-mockup. Bright independent ecommerce catalog packshot for Last Table, a fictional app for refilling restaurant cancellations. A small single product arrangement of a vivid leaf-green enamel restaurant reservation table sign with a white slot number 08 and one off-white folded booking ticket with a small tomato-red checker border leaning against the sign. Modern graphic design, casual independent restaurant feel. Center the sculptural objects, fully visible, with breathing room on all sides. Beautiful clean high-key product photography with accurate rich green and cherry red, soft near-invisible contact shadow. True transparent background with real alpha, no floor, no human, no room, no background rectangle, no branding beyond the described tag, no watermark. Landscape 3:2 framing.”
