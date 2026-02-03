import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

/**
 * Card con imagen, título, descripción y área clicable.
 * @param {string} image - URL de la imagen
 * @param {string} title - Título
 * @param {string} description - Texto secundario
 * @param {function} onClick - Callback al hacer clic (opcional)
 * @param {number} maxWidth - Ancho máximo en px (default 345)
 */
export default function ActionAreaCard({
  image = '/static/images/cards/contemplative-reptile.jpg',
  title = 'Lizard',
  description = 'Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica',
  onClick,
  maxWidth = 345,
}) {
  return (
    <Card sx={{ maxWidth }}>
      <CardActionArea onClick={onClick}>
        <CardMedia
          component="img"
          height="140"
          image={image}
          alt={title}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
