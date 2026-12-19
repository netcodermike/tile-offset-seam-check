# Tile Offset Seam Check

Find the lowest-contrast crop offset for a repeating grayscale tile and quantify the seam before and after.

![Sample run from Tile Offset Seam Check](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Provide a rectangular grid of integer intensities from 0 to 255. A cut is the column or row that becomes first. Compare opposing borders with summed absolute differences. Lower scores mean less intensity change at the seam.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `improvement_percent`

Calculate the percentage reduction in seam intensity difference, returning zero for an already perfect seam. JSON input supports UTF-8 with or without a byte order mark.
