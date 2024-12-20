import React from 'react';
import { MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { Strings } from '@app/constants';

export default function RowActions({ actions, onClickAction }) {
  const navigate = useNavigate();
  return (
    <>
      {actions?.map((action) => (
        <MenuItem
          key={action.label}
          onClick={() => {
            onClickAction();
            if (action.label === Strings.rowActions.view) {
              navigate('/dashboard/user/' + action.row?.id);
            } else {
              action.callback?.();
            }
          }}
        >
          {action.label}
        </MenuItem>
      ))}
    </>
  );
}
