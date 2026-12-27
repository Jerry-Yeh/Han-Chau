import SelectPlan from './SelectPlan';

import type { WorkoutPlan } from '../../interface';

export interface SelectPlanProps {
  children?: React.ReactNode;
  show: boolean;
  planList: WorkoutPlan[];
  onClose: () => void;
  onPrevious: () => void;
  onNext: (plan: WorkoutPlan) => void;
}

export default SelectPlan;
