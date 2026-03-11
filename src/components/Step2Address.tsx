import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormStore } from '../store/formStore';
import { useCategories } from '../hooks/useCategories';
import { step2Schema, type Step2Data } from '../validation/schemas';
import StepIndicator from './StepIndicator';
import styles from '../styles/FormCard.module.scss';

const Step2Address: React.FC = () => {
  const { data: storeData, setFields } = useFormStore();
  const navigate = useNavigate();
  const { data: categories, isLoading, isError } = useCategories();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      workplace: storeData.workplace,
      address: storeData.address,
    },
  });

  const onSubmit = (values: Step2Data) => {
    setFields(values);
    navigate('/step3');
  };

  const handleBack = () => {
    setFields(getValues());
    navigate('/step1');
  };

  return (
    <div className={styles.wrapper}>
      <div className={`card ${styles.card}`}>
        <div className="card-body p-4">
          <StepIndicator currentStep={2} />
          <h3 className={`text-center mb-4 ${styles.title}`}>Адрес и место работы</h3>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-3">
              <label htmlFor="workplace" className="form-label">
                Место работы <span className="text-danger">*</span>
              </label>

              {isLoading ? (
                <div className="d-flex align-items-center gap-2">
                  <div className="spinner-border spinner-border-sm" role="status" />
                  <span className="text-muted">Загрузка категорий...</span>
                </div>
              ) : isError ? (
                <div className="alert alert-danger py-2">
                  Не удалось загрузить список. Попробуйте обновить страницу.
                </div>
              ) : (
                <select
                  id="workplace"
                  className={`form-select ${errors.workplace ? 'is-invalid' : ''}`}
                  {...register('workplace')}
                >
                  <option value="">Выберите место работы</option>
                  {categories?.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              )}
              {errors.workplace && (
                <div className="invalid-feedback d-block">{errors.workplace.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">
                Адрес проживания <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="address"
                className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                placeholder="Введите адрес проживания"
                {...register('address')}
              />
              {errors.address && (
                <div className="invalid-feedback">{errors.address.message}</div>
              )}
            </div>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary flex-fill"
                onClick={handleBack}
              >
                Назад
              </button>
              <button type="submit" className="btn btn-primary flex-fill">
                Далее
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Step2Address;
