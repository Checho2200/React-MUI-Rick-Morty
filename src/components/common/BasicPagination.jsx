import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

/**
 * Paginación MUI.
 * @param {number} count - Total de páginas
 * @param {number} page - Página actual (1-based)
 * @param {function} onChange - (event, value) => void
 * @param {string} color - 'primary' | 'secondary'
 * @param {boolean} disabled
 */
export default function BasicPagination({
  count = 10,
  page = 1,
  onChange,
  color = 'primary',
  disabled = false,
}) {
  return (
    <Stack spacing={2} alignItems="center" sx={{ mt: 2 }}>
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        color={color}
        disabled={disabled}
        showFirstButton
        showLastButton
      />
    </Stack>
  );
}
