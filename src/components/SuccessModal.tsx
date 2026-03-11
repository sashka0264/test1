import React from 'react';

interface SuccessModalProps {
  show: boolean;
  onClose: () => void;
  lastName: string;
  firstName: string;
  amount: number;
  term: number;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  show,
  onClose,
  lastName,
  firstName,
  amount,
  term,
}) => {
  if (!show) return null;

  return (
    <>
      <div className="modal-backdrop fade show" onClick={onClose} />
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header bg-success text-white border-0">
              <h5 className="modal-title">Заявка одобрена!</h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Закрыть"
                onClick={onClose}
              />
            </div>
            <div className="modal-body text-center py-4">
              <div className="mb-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  fill="currentColor"
                  className="text-success"
                  viewBox="0 0 16 16"
                >
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
                </svg>
              </div>
              <p className="fs-5 mb-0">
                Поздравляем, {lastName} {firstName}. Вам одобрена ${amount} на {term} дней.
              </p>
            </div>
            <div className="modal-footer justify-content-center border-0">
              <button type="button" className="btn btn-success px-4" onClick={onClose}>
                Закрыть
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessModal;
