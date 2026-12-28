/* Raw observations in, frequencies out. Pass the original edges back as
 * manual bounds to compare facets on exactly the same intervals. */
function histogramBins(values, settings = {}, decimal = "."){
  const limit = 500;
  const result = { edges: [], counts: [], invalid: 0, outside: 0, error: "" };
  const fail = error => ({ ...result, error });
  function number(value){
    if (typeof value === "number") return value;
    if (typeof value !== "string") return NaN;
    let s = value.trim().replace(/^−/, "-");
    if (decimal === ",") s = s.replace(",", ".");
    if (/^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:\.\d+)?$/.test(s)) s = s.replace(/\s/g, "");
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
  }

  let min = Infinity, max = -Infinity;
  const observations = [];
  for (const raw of values) {
    const value = number(raw);
    if (!Number.isFinite(value)) {
      result.invalid++;
      continue;
    }
    observations.push(value);
    min = Math.min(min, value);
    max = Math.max(max, value);
  }

  // Keep the tolerance relative to the numbers and much smaller than a bin.
  // For example, 0.3 / 0.1 should start at 3 and not at 2.
  function close(a, b, step){
    return Math.abs(a - b) <= Math.min(Math.abs(a) * Number.EPSILON * 2, step * 1e-7);
  }
  function clean(value, step){
    const rounded = Number(value.toPrecision(15));
    return close(value, rounded, step) ? rounded : value;
  }
  function multiple(value, width){
    const q = value / width;
    const nearest = Math.round(q);
    return close(q, nearest, 1) ? nearest : q;
  }
  function decimalPlaces(value){
    const [digits, exponent = 0] = String(value).split("e");
    return (digits.split(".")[1] || "").length - Number(exponent);
  }

  let edges;
  if (settings.mode === "manual") {
    const { bounds } = settings;
    const separator = decimal === "," ? /\s*;\s*|,\s+|\s+/ : /\s*[,;]\s*|\s+/;
    const parts = Array.isArray(bounds) ? bounds : String(bounds ?? "").trim().split(separator, limit + 2);
    if (parts.length > limit + 1) return fail("limit");
    if (parts.length < 2) return fail("bounds");
    edges = parts.map(number);
    if (!edges.every(Number.isFinite)) return fail("bounds");
    if (edges.some((v, i) => i && v <= edges[i - 1])) return fail("order");
  } else if (!observations.length) {
    return fail("empty");
  } else if (settings.mode === "width") {
    const width = number(settings.width);
    if (!Number.isFinite(width) || width <= 0) return fail("width");
    const start = Math.floor(multiple(min, width));
    const end = Math.ceil(multiple(max, width));
    const count = Math.max(1, end - start);
    if (count > limit) return fail("limit");
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end)) return fail("precision");
    edges = Array.from({length: count + 1}, (_, i) => clean((start + i) * width, width));
  } else {
    const count = number(settings.count === undefined ? 10 : settings.count);
    if (!Number.isInteger(count) || count < 1) return fail("count");
    if (count > limit) return fail("limit");
    if (min === max) {
      const half = Math.max(.5, Math.abs(min) * Number.EPSILON);
      edges = [min - half, min + half];
    } else {
      // Interpolate in integer units where possible, rounding only the
      // final division. In particular, −0.3 + 3 × 0.1 must be exactly zero.
      const step = (max - min) / count;
      const scale = 10 ** Math.max(0, decimalPlaces(min), decimalPlaces(max));
      const a = Math.round(min * scale), b = Math.round(max * scale);
      const exact = Number.isSafeInteger(Math.max(Math.abs(a), Math.abs(b)) * count)
        && Number.isFinite(scale * count);
      edges = [min];
      for (let i = 1; i < count; i++) {
        edges.push(exact ? (a * (count - i) + b * i) / (scale * count) : clean(min + i * step, step));
      }
      edges.push(max);
    }
  }

  if (!Number.isFinite(edges.at(-1) - edges[0])) return fail("precision");
  let step = Infinity;
  for (let i = 1; i < edges.length; i++) step = Math.min(step, edges[i] - edges[i - 1]);
  if (!(step > 0)) return fail("precision");

  // [left, right) except for the final bin, which includes the last edge.
  const counts = Array(edges.length - 1).fill(0);
  for (const value of observations) {
    if ((value < edges[0] && !close(value, edges[0], step)) ||
        (value > edges.at(-1) && !close(value, edges.at(-1), step))) {
      result.outside++;
      continue;
    }
    let lo = 0, hi = counts.length;
    while (lo + 1 < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (value >= edges[mid] || close(value, edges[mid], step)) lo = mid;
      else hi = mid;
    }
    counts[lo]++;
  }
  return { ...result, edges, counts };
}
