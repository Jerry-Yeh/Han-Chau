import React from 'react';
import { useTranslation } from 'react-i18next';

import HCBottomSheet from '~/components/BottomSheet';
import HCInput, { InputChangeEventType } from '~/components/Input';
import HCButton from '~/components/Button';

import type { CreatePlanProps } from '.';

const CreatePlan: React.FC<CreatePlanProps> = ({ show, name, onChangeName, onClose, onConfirm }) => {
  const { t } = useTranslation('translation', { keyPrefix: 'exercise' });

  return (
    <HCBottomSheet show={show} title={t('make-new-workout-plan')} keyboard onClose={onClose}>
      <div className='px-4 pt-4'>
        <HCInput
          value={name}
          placeholder={t('input-workout-plan-name')}
          onChange={(e: InputChangeEventType) => onChangeName(e.target.value)}
          className='mb-3'
        />
        <HCButton color='primary' disabled={!name} onClick={onConfirm}>
          {t('make-workout-plan')}
        </HCButton>
      </div>
    </HCBottomSheet>
  );
};

export default CreatePlan;
