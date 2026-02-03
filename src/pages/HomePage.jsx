import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function HomePage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Rick and Morty
      </Typography>
      <Typography color="text.secondary">
        Bienvenido. Usa el menú para ver personajes, ubicaciones o episodios de la{' '}
        <Typography component="a" href="https://rickandmortyapi.com/documentation" target="_blank" rel="noopener noreferrer" color="primary">
          API de Rick and Morty
        </Typography>
        .
      </Typography>
    </Box>
  );
}

export default HomePage;
