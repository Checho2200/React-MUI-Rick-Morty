import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

/**
 * Tabla personalizada MUI.
 * @param {Array<{ id: string, label: string, align?: 'left'|'right' }>} columns
 * @param {Array<Object>} rows - Cada fila es un objeto con keys que coinciden con column.id
 * @param {string} rowKey - clave del row para key (ej. 'id')
 */
export default function CustomizedTables({ columns = [], rows = [], rowKey = 'id', minWidth = 700 }) {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth }} aria-label="customized table">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <StyledTableCell key={col.id} align={col.align || 'left'}>
                {col.label}
              </StyledTableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row[rowKey] ?? row.id}>
              {columns.map((col, idx) => (
                <StyledTableCell
                  key={col.id}
                  align={col.align || 'left'}
                  component={idx === 0 ? 'th' : undefined}
                  scope={idx === 0 ? 'row' : undefined}
                >
                  {row[col.id]}
                </StyledTableCell>
              ))}
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
