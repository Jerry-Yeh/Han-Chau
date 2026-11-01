import { UPPERLOWERCORE, MODALITY, CHALLENGE, LEVEL } from '~/enums/exercise';

import type { CompleteExercise } from '~/services/exercise';
import type { Nullable } from '~/typings/utils';

export interface WorkoutPlan {
  id: string;
  name: string;
  challenge: CHALLENGE; // Calculated from the exercise in the exercise list.
  upperLowerCoreList: UPPERLOWERCORE[]; // According to the 'upperLowerCore' included in the exercise list.
  modalityList: MODALITY[]; // According to the 'modality' included in the exercise list.
  exerciseList: CompleteExercise[];
}

export interface FilterType {
  muscleGroup: number[];
  modalities: number[];
  level: Nullable<LEVEL>;
}
