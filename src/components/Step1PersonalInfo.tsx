import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import InputMask from 'react-input-mask';
import { useFormStore } from '../store/formStore';
import { step1Schema, type Step1Data } from '../validation/schemas';
import StepIndicator from './StepIndicator';
import styles from '../styles/FormCard.module.scss';

const Step1PersonalInfo: React.FC = () => {
  const { data: storeData, setFields } = useFormStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      phone: storeData.phone,
      firstName: storeData.firstName,
      lastName: storeData.lastName,
      gender: storeData.gender,
    },
  });

  const onSubmit = (values: Step1Data) => {
    setFields(values);
    navigate('/step2');
  };

  return (
    <div className={styles.wrapper}>
      <div className={`card ${styles.card}`}>
        <div className="card-body p-4">
          <StepIndicator currentStep={1} />
          <h3 className={`text-center mb-4 ${styles.title}`}>Личные данные</h3>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-3">
              <label htmlFor="phone" className="form-label">
                Телефон <span className="text-danger">*</span>
              </label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <InputMask
                    mask="0999 999 999"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  >
                    {/* @ts-ignore — react-input-mask render-prop типизация */}
                    {(inputProps: React.InputHTMLAttributes<HTMLInputElement>) => (
                      <input
                        {...inputProps}
                        type="tel"
                        id="phone"
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        placeholder="0XXX XXX XXX"
                      />
                    )}
                  </InputMask>
                )}
              />
              {errors.phone && (
                <div className="invalid-feedback d-block">{errors.phone.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="firstName" className="form-label">
                Имя <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                placeholder="Введите имя"
                {...register('firstName')}
              />
              {errors.firstName && (
                <div className="invalid-feedback">{errors.firstName.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="lastName" className="form-label">
                Фамилия <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                placeholder="Введите фамилию"
                {...register('lastName')}
              />
              {errors.lastName && (
                <div className="invalid-feedback">{errors.lastName.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="gender" className="form-label">
                Пол <span className="text-danger">*</span>
              </label>
              <select
                id="gender"
                className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                {...register('gender')}
              >
                <option value="">Выберите пол</option>
                <option value="male">Мужской</option>
                <option value="female">Женский</option>
              </select>
              {errors.gender && (
                <div className="invalid-feedback">{errors.gender.message}</div>
              )}
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary">
                Далее
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Step1PersonalInfo;
