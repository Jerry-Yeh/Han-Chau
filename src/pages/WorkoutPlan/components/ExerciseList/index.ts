import ExerciseList from './ExerciseList';

import type { Exercise } from '~/static/exercise/data';
import type { CompleteExercise } from '~/services/exercise';

export interface ExerciseListProps<T extends Exercise | CompleteExercise> {
  children?: React.ReactNode;
  data: T[];
  type?: 'add' | 'info';
  bleed?: boolean;
  title?: boolean;
  onClick: (id: T['id']) => void;
  onControl: (id: T['id']) => void;
}

export default ExerciseList;
