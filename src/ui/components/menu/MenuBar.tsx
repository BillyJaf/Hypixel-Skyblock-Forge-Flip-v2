import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import FilterModal from './filters/FilterModal';
import FilterListIcon from '@mui/icons-material/FilterList';
import SettingsIcon from '@mui/icons-material/Settings';
import SettingsModal from './settings/SettingsModal';
import SearchBar from './search/SearchBar';
import { Tooltip } from '@mui/material';
import RefetchBazaar from './refetch/RefetchBazaar';
import RefetchAuction from './refetch/RefetchAuction';

const MenuBar: React.FC = () => {
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);

  return (
    <>
      <AppBar position="sticky">
        <Toolbar
          sx={{
            gap: { xs: 0.5, sm: 1.5 },
            flexWrap: { xs: 'wrap', md: 'nowrap' },
            py: { xs: 1, md: 0 },
          }}
        >
          <Tooltip title={'Filter'}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="filter items"
              onClick={() => setFilterOpen(true)}
            >
              <FilterListIcon />
            </IconButton>
          </Tooltip>
          <Typography
            variant="h6"
            component="div"
            noWrap
            sx={{
              flexGrow: 1,
              minWidth: 0,
              fontSize: { xs: '1rem', sm: '1.25rem' },
            }}
          >
            Hypixel SkyBlock Forge Flipper
          </Typography>
          <Box
            sx={{
              order: { xs: 3, md: 0 },
              width: { xs: '100%', md: 280, lg: 340 },
              flexShrink: 0,
            }}
          >
            <SearchBar />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <RefetchBazaar />
            <RefetchAuction />
            <Tooltip title={'Settings'}>
              <IconButton
                size="large"
                edge="end"
                color="inherit"
                aria-label="settings"
                onClick={() => setSettingsOpen(true)}
              >
                <SettingsIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
      {filterOpen && (
        <FilterModal filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
      )}
      {settingsOpen && (
        <SettingsModal
          settingsOpen={settingsOpen}
          setSettingsOpen={setSettingsOpen}
        />
      )}
    </>
  );
};

export default MenuBar;
