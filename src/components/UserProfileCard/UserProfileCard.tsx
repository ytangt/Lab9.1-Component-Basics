import React from 'react';
import { type UserProfileCardProps } from '../../types';

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  showEmail = true,
  showRole = true,
  onEdit,
  children,
}) => {
  return (
    <div className="card" style={{ width: '18rem' }}>
      {user.avatarUrl && <img src={user.avatarUrl} className="card-img-top" alt={user.name} />}
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        {showEmail && <p className="card-text">{user.email}</p>}
        {showRole && <p className="card-text">{user.role}</p>}
        {onEdit && (
          <button className="btn btn-primary" onClick={() => onEdit(user.id)}>
            Edit
          </button>
        )}
        {children}
      </div>
    </div>
  );
};