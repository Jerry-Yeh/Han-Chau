import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import ExerciseService from '~/services/exercise';

import type { WorkoutPlan } from '~/pages/WorkoutPlan/interface';

const useUrlPlan = () => {
  const { planId } = useParams();

  const [plan, setPlan] = useState<WorkoutPlan>({
    id: '',
    name: '',
    challenge: 0,
    upperLowerCoreList: [],
    modalityList: [],
    exerciseList: [],
  });

  useEffect(() => {
    if (!planId) return;
    ExerciseService.queryPlan(planId).then((planData) => {
      setPlan(ExerciseService.transPlanFromRawData(planData));
    });
  }, [planId]);

  return [plan, setPlan] as const;
};

export default useUrlPlan;
