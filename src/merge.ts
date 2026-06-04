export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[]
): number[] {
  const col2 = [...collection2].reverse();

  const merged12 = mergeTwo(collection1, col2);

  return mergeTwo(merged12, collection3);
}

function mergeTwo(a: number[], b: number[]): number[] {
  const result: number[] = [];

  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  while (i < a.length) {
    result.push(a[i]);
    i++;
  }

  while (j < b.length) {
    result.push(b[j]);
    j++;
  }

  return result;
}