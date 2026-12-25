import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import ItemDisplay from './ui/components/display/ItemDisplay';
import MenuBar from './ui/components/menu/MenuBar';
import { FiltersProvider } from './ui/context/FilterContext';
import { darkTheme } from './ui/theme/Theme';
import { DataProvider } from './ui/context/DataContext';
import FetchErrorAlerts from './ui/components/feedback/FetchErrorAlerts';

const backgroundStyle = {
  bgcolor: 'background.default',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  minHeight: '100vh',
};

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={backgroundStyle}>
        <DataProvider>
          <FiltersProvider>
            <MenuBar />
            <ItemDisplay />
            <FetchErrorAlerts />
          </FiltersProvider>
        </DataProvider>
      </Box>
    </ThemeProvider>
  );
}

export default App;
