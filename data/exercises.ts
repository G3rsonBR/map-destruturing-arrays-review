import { exercises as easy } from "./list-easy"
import { exercises as normal } from "./list-normal"
import { exercises as hard } from "./list-hard"

export const exercises = [...easy, ...normal, ...hard]

export function getExercisesByList(list: 1 | 2 | 3) {
  return exercises.filter(e => e.list === list)
}
