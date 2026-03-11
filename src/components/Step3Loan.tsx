import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useFormStore } from '../store/formStore';
import { submitLoanApplication } from '../api/productsApi';
import { step3Schema, type Step3Data } from '../validation/schemas';
import StepIndicator from './StepIndicator';
import SuccessModal from './SuccessModal';
import styles from '../styles/FormCard.module.scss';

const Step3Loan: React.FC = () => {
  const { data: storeData, setFields } = useFormStore();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const { control, handleSubmit, watch, getValues } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      loanAmount: storeData.loanAmount,
      loanTerm: storeData.loanTerm,
    },
  });

  const loanAmount = watch('loanAmount');
  const loanTerm = watch('loanTerm');

  const mutation = useMutation({
    mutationFn: submitLoanApplication,
    onSuccess: () => {
      setShowModal(true);
    },
  });

  const onSubmit = (values: Step3Data) => {
    setFields(values);
    mutation.mutate({
      title: `${storeData.firstName} ${storeData.lastName}`,
    });
  };

  const handleBack = () => {
    setFields(getValues());
    navigate('/step2');
  };

  return (
    <div className={styles.wrapper}>
      <div className={`card ${styles.card}`}>
        <div className="card-body p-4">
          <StepIndicator currentStep={3} />
          <h3 className={`text-center mb-4 ${styles.title}`}>Параметры займа</h3>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-4">
              <label htmlFor="loanAmount" className="form-label">
                Сумма займа: <span className={styles.rangeValue}>${loanAmount}</span>
              </label>
              <Controller
                name="loanAmount"
                control={control}
                render={({ field }) => (
                  <input
                    type="range"
                    id="loanAmount"
                    className="form-range"
                    min={200}
                    max={1000}
                    step={100}
                    value={field.value}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                )}
              />
              <div className="d-flex justify-content-between text-muted small">
                <span>$200</span>
                <span>$1000</span>
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="loanTerm" className="form-label">
                Срок займа: <span className={styles.rangeValue}>{loanTerm} дней</span>
              </label>
              <Controller
                name="loanTerm"
                control={control}
                render={({ field }) => (
                  <input
                    type="range"
                    id="loanTerm"
                    className="form-range"
                    min={10}
                    max={30}
                    step={1}
                    value={field.value}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                )}
              />
              <div className="d-flex justify-content-between text-muted small">
                <span>10 дней</span>
                <span>30 дней</span>
              </div>
            </div>

            {mutation.isError && (
              <div className="alert alert-danger py-2 mb-3">
                Ошибка при отправке заявки. Попробуйте ещё раз.
              </div>
            )}

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary flex-fill"
                onClick={handleBack}
              >
                Назад
              </button>
              <button
                type="submit"
                className="btn btn-success flex-fill"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                    Отправка...
                  </>
                ) : (
                  'Подать заявку'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <SuccessModal
        show={showModal}
        onClose={() => setShowModal(false)}
        lastName={storeData.lastName}
        firstName={storeData.firstName}
        amount={loanAmount}
        term={loanTerm}
      />
    </div>
  );
};

export default Step3Loan;
