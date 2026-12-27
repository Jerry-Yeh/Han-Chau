import React from 'react';
import { useTranslation } from 'react-i18next';

import HCBottomSheet from '~/components/BottomSheet';
import PlanList from '../PlanList';

import type { ListItemType } from '~/components/List';
import type { SelectPlanProps } from '.';

const SelectPlan: React.FC<SelectPlanProps> = ({
  show,
  planList,
  onClose,
  onPrevious,
  onNext,
}: SelectPlanProps) => {
  const { t } = useTranslation('translation', { keyPrefix: 'exercise.select-plan' });

  const handleClickItem = (item: ListItemType) => {
    const clickedPlan = planList.find((plan) => plan.id === item.key);

    if (clickedPlan) {
      onNext(clickedPlan);
    }
  };

  return (
    <HCBottomSheet
      show={show}
      title={t(`title`)}
      prefix
      handle
      onClose={onClose}
      onPrefix={onPrevious}
    >
      <PlanList data={planList} bleed onClick={handleClickItem} />
    </HCBottomSheet>
  );
};

export default SelectPlan;
