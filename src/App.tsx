
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, CssBaseline, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, ThemeProvider, Toolbar, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router';
import './App.scss';
import { getLeagues } from './shared/api/league-api';
import { LeagueSelector } from './shared/components/league-selector';
import { setLeagues } from './shared/store/league-slice';
import { useAppDispatch } from './shared/store/store';
import { poeToolTheme } from './theme';


function App() {
  const [open, setOpen] = useState(true);
  const dispatch = useAppDispatch();

  const { data: leagues } = useQuery({
    queryKey: ['leagues'],
    queryFn: getLeagues,
  });

  useEffect(() => {
    if (leagues) {
      dispatch(setLeagues(leagues));
    }
  }, [leagues, dispatch]);
  const toggleDrawer = () =>
    setOpen(o => !o);

  return (
    <>
      <ThemeProvider theme={poeToolTheme}>
          <CssBaseline />

          <div className="site-shell">

            <div className={`site-sidenav ${open ? 'open' : ''}`}>
              <Toolbar className="sidenav-toolbar" >
                <img src="./src/assets/logo_no_bg_medium.png" alt="POE Tool Logo" className="brand-logo" />
                <span className='brand-title'>POE TOOL</span>
              </Toolbar>
              <List >
                <ListItem key='Scarabs' >
                  <Link to="/scarabs" >
                    <ListItemButton >
                      <ListItemIcon className="sidenav-icon">
                        <img src='https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvU2NhcmFicy9UaWVyNFNjYXJhYlN0cm9uZ2JveGVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/dd7b8bd53f/Tier4ScarabStrongboxes.png' alt='Scarabs' className="sidenav-icon" />
                      </ListItemIcon>
                      <ListItemText primary='Scarabs' />
                    </ListItemButton>
                  </Link>
                </ListItem>
                <ListItem key='Maps' >
                  <ListItemButton disabled>
                    <ListItemText primary=' Maps (coming)' />
                  </ListItemButton>
                </ListItem>
              </List>
            </div>

            <AppBar className="topbar" >
              <Toolbar className='topbar-toolbar'>
                <IconButton
                  onClick={toggleDrawer}
                  size="large"
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  sx={{ mr: 2 }}
                >
                  <MenuIcon />
                </IconButton>
                <img src='https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvU2NhcmFicy9UaWVyNFNjYXJhYlN0cm9uZ2JveGVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/dd7b8bd53f/Tier4ScarabStrongboxes.png' alt="Scarabs" className="sidenav-icon" />
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, }}>
                  Scarabs
                </Typography>
                <LeagueSelector />
              </Toolbar>
            </AppBar>
            <div className='site-content'>
              <Outlet />
            </div>
          </div>
      </ThemeProvider >
    </>
  )
}

export default App
