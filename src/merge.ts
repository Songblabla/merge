/**
 * Merges two arrays that are both sorted ascending (min→max).
 * Uses the classic two-pointer merge from merge sort — no sort functions allowed.
 */
function mergeTwoAscending(a: number[], b: number[]): number[] {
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

  // Append any remaining elements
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

/**
 * Reverses an array without using any sort function.
 * Converts collection_2 (max→min) into ascending order (min→max).
 */
function reverseArray(arr: number[]): number[] {
  const result: number[] = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

/**
 * Merges three integer arrays into a single sorted ascending array.
 *
 * Preconditions:
 *   - collection_1: sorted ascending (min → max)
 *   - collection_2: sorted descending (max → min)
 *   - collection_3: sorted ascending (min → max)
 *
 * No sort functions are used anywhere in this implementation.
 */
export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[]
): number[] {
  // Step 1: Reverse collection_2 so all three are ascending
  const collection2Asc = reverseArray(collection2);

  // Step 2: Merge collection_1 and collection_2 (both ascending)
  const partial = mergeTwoAscending(collection1, collection2Asc);

  // Step 3: Merge the result with collection_3 (also ascending)
  return mergeTwoAscending(partial, collection3);
}
