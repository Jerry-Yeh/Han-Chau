import CreatePlan from './CreatePlan';

export interface CreatePlanProps {
  children?: React.ReactNode;
  show: boolean;
  name: string;
  onChangeName: (name: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export default CreatePlan;
