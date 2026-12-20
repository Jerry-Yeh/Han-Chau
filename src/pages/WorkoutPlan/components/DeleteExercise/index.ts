import DeleteExercise from './DeleteExercise';

import type { CompleteExercise } from '~/services/exercise';
import type { WorkoutPlan } from '~/pages/WorkoutPlan/interface';

export interface DeleteExerciseProps {
  children?: React.ReactNode;
  show: boolean;
  plan: WorkoutPlan;
  exercise: CompleteExercise;
  onClose: () => void;
  onConfirm: (updatedPlan: WorkoutPlan) => void;
}

export default DeleteExercise;
