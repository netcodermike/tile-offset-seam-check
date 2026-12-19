import { readFileSync } from 'node:fs'

export function analyze({tile}) {
  if (!Array.isArray(tile) || !tile.length || !Array.isArray(tile[0]) || !tile[0].length) throw Error('Provide a rectangular tile');
  const width = tile[0].length, height = tile.length;
  if (tile.some(row => !Array.isArray(row) || row.length !== width ||
      row.some(value => !Number.isInteger(value) || value < 0 || value > 255))) throw Error('Tile values must be integer intensities');
  const columns = Array.from({length:width}, (_,x) => tile.reduce(
    (sum,row) => sum + Math.abs(row[x] - row[(x+width-1)%width]),0));
  const rows = tile.map((row,y) => row.reduce(
    (sum,value,x) => sum + Math.abs(value - tile[(y+height-1)%height][x]),0));
  const best = values => values.reduce((index, value, i) => value < values[index] ? i : index, 0);
  const column = best(columns), row = best(rows);
  const original = columns[0] + rows[0];
  const bestScore = columns[column] + rows[row];
  const improvement_percent = original ? Number((100 * (original - bestScore) / original).toFixed(2)) : 0;
  return {improvement_percent, column_cut:column, row_cut:row, original_seam:original, best_seam:bestScore};
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
