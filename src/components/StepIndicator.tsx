import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps = 3,
}) => {
  return (
    <div className="step-indicator">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1;
        let className = 'step-indicator__dot';

        if (step === currentStep) className += ' step-indicator__dot--active';
        else if (step < currentStep) className += ' step-indicator__dot--completed';

        return <span key={step} className={className} />;
      })}
    </div>
  );
};

export default StepIndicator;
