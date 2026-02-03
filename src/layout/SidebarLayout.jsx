import * as React from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import PlaceIcon from '@mui/icons-material/Place';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useColorMode } from '../context/ColorModeContext';
import { BasicBreadcrumbs } from '../components/common';

const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open && {
      ...openedMixin(theme),
      '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
      ...closedMixin(theme),
      '& .MuiDrawer-paper': closedMixin(theme),
    }),
  })
);

const navItems = [
  { label: 'Inicio', path: '/', icon: <HomeIcon /> },
  { label: 'Personajes', path: '/personajes', icon: <PeopleIcon /> },
  { label: 'Ubicaciones', path: '/ubicaciones', icon: <PlaceIcon /> },
  { label: 'Episodios', path: '/episodios', icon: <VideoLibraryIcon /> },
];

const pathToBreadcrumb = {
  '': 'Inicio',
  personajes: 'Personajes',
  ubicaciones: 'Ubicaciones',
  episodios: 'Episodios',
};

function buildBreadcrumbItems(pathname) {
  const segments = pathname.replace(/^\//, '').split('/').filter(Boolean);
  if (segments.length === 0) return [{ label: 'Inicio' }];
  const items = [{ label: 'Inicio', href: '/' }];
  let acc = '';
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const label = pathToBreadcrumb[seg] ?? seg;
    items.push(i === segments.length - 1 ? { label } : { label, href: acc });
  });
  return items;
}

export default function SidebarLayout() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { mode, toggleColorMode } = useColorMode();
  const breadcrumbItems = buildBreadcrumbItems(location.pathname);

  const [open, setOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    if (isMobile) setMobileOpen(true);
    else setOpen(true);
  };

  const handleDrawerClose = () => {
    if (isMobile) setMobileOpen(false);
    else setOpen(false);
  };

  const handleNav = (path) => {
    navigate(path);
    if (isMobile) setMobileOpen(false);
  };

  const drawerContent = (isOpen) => (
    <>
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose} size="large">
          {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </DrawerHeader>
      <Divider />
      <List>
        {navItems.map(({ label, path, icon }) => {
          const selected = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
          return (
            <ListItem key={path} disablePadding sx={{ display: 'block' }}>
              <ListItemButton
                selected={selected}
                onClick={() => handleNav(path)}
                sx={[
                  { minHeight: 48, px: 2.5 },
                  isOpen ? { justifyContent: 'initial' } : { justifyContent: 'center' },
                ]}
              >
                <ListItemIcon
                  sx={[
                    { minWidth: 0, justifyContent: 'center' },
                    isOpen ? { mr: 3 } : { mr: 'auto' },
                  ]}
                >
                  {icon}
                </ListItemIcon>
                <ListItemText
                  primary={label}
                  sx={[isOpen ? { opacity: 1 } : { opacity: 0 }]}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </>
  );

  const permanentDrawer = (
    <Drawer variant="permanent" open={open}>
      {drawerContent(open)}
    </Drawer>
  );

  const temporaryDrawer = (
    <MuiDrawer
      variant="temporary"
      open={mobileOpen}
      onClose={handleDrawerClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
      }}
    >
      {drawerContent(true)}
    </MuiDrawer>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" open={open && !isMobile}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="abrir menú"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[{ marginRight: 2 }, open && !isMobile && { display: 'none' }]}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Rick and Morty API
          </Typography>
          <IconButton color="inherit" onClick={toggleColorMode} aria-label={mode === 'dark' ? 'Modo claro' : 'Modo oscuro'}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>
      {isMobile ? temporaryDrawer : permanentDrawer}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${open ? drawerWidth : 56}px)` },
          ml: { md: open ? 0 : 0 },
        }}
      >
        <DrawerHeader />
        <Box sx={{ mb: 2 }}>
          <BasicBreadcrumbs items={breadcrumbItems} />
        </Box>
        <Outlet />
      </Box>
    </Box>
  );
}
