import { useLoaderData, useNavigation, useSearchParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { ActionAreaCard, BasicPagination, CircularWithValueLabel } from '../components/common';

function CharactersPage() {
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

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Personajes
      </Typography>
      {isLoading && (
        <Box display="flex" justifyContent="center" py={2}>
          <CircularWithValueLabel />
        </Box>
      )}
      <Grid container spacing={2}>
        {results.map((char) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={char.id}>
            <ActionAreaCard
              image={char.image}
              title={char.name}
              description={`${char.status} · ${char.species}`}
            />
          </Grid>
        ))}
      </Grid>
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

export default CharactersPage;
