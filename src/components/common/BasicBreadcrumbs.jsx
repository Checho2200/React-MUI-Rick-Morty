import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { Link as RouterLink } from 'react-router-dom';

/**
 * items: Array<{ label: string, href?: string }>
 * Si href no se pasa, es el ítem actual (no clicable).
 */
export default function BasicBreadcrumbs({ items = [], onClick }) {
  const handleClick = (event, item) => {
    if (item.href == null) event.preventDefault();
    onClick?.(event, item);
  };

  return (
    <div role="presentation" onClick={(e) => items.find((i) => !i.href) && handleClick(e, items.find((i) => !i.href))}>
      <Breadcrumbs aria-label="breadcrumb">
        {items.map((item) =>
          item.href != null ? (
            <Link
              key={item.href}
              underline="hover"
              color="inherit"
              component={RouterLink}
              to={item.href}
              onClick={(e) => handleClick(e, item)}
            >
              {item.label}
            </Link>
          ) : (
            <Typography key="current" sx={{ color: 'text.primary' }}>
              {item.label}
            </Typography>
          )
        )}
      </Breadcrumbs>
    </div>
  );
}
