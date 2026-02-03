import { useLoaderData, useNavigation, useSearchParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CustomizedTables, BasicPagination, CircularWithValueLabel } from '../components/common';

const COLUMNS = [
  { id: 'name', label: 'Nombre' },
  { id: 'episode', label: 'Código' },
  { id: 'air_date', label: 'Fecha de emisión' },
];

function EpisodesPage() {
  const data = useLoaderData();
  const navigation = useNavigation();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const isLoading = navigation.state === 'loading';

  const handlePageChange = (_, value) => {
    setSearchParams({ page: String(value) });
  };

  if (navigation.state === 'loading' && !data) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200} p={4}>
        <CircularWithValueLabel />
      </Box>
    );
  }

  if (data?.error) {
    return <Typography color="error">Error: {data.error}</Typography>;
  }

  const { results = [], info = {} } = data || {};
  const rows = results.map((ep) => ({
    id: ep.id,
    name: ep.name,
    episode: ep.episode,
    air_date: ep.air_date,
  }));

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Episodios
      </Typography>
      {isLoading && (
        <Box display="flex" justifyContent="center" py={2}>
          <CircularWithValueLabel />
        </Box>
      )}
      <CustomizedTables columns={COLUMNS} rows={rows} rowKey="id" />
      {info.pages > 1 && (
        <BasicPagination
          count={info.pages}
          page={page}
          onChange={handlePageChange}
          disabled={isLoading}
        />
      )}
    </Box>
  );
}

export default EpisodesPage;
