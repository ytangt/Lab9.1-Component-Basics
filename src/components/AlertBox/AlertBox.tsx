import React from 'react';
import { type AlertBoxProps } from '../../types';

export const AlertBox: React.FC<AlertBoxProps> = ({
  type,
  message,
  onClose,
  children,
}) => {
 
  const bsType = {
    success: 'alert-success',
    error: 'alert-danger',
    warning: 'alert-warning',
    info: 'alert-info',
  };

  return (
    <div
      className={`alert ${bsType[type]} d-flex justify-content-between align-items-center`}
      role="alert"
    >
      <span>{message}</span>
      {onClose && (
        <button type="button" className="btn-close" onClick={onClose}></button>
      )}
      {children}
    </div>
  );
};