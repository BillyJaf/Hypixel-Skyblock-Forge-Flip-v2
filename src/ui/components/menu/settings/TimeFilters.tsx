import React from 'react';
import {
  Box,
  FormControlLabel,
  FormGroup,
  IconButton,
  Slider,
  Switch,
  Tooltip,
  Typography,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { getQuickForgeMultiplier } from '../../../utils/time';

interface TimeFilterToggles {
  quickForgeLevel: number;
  setQuickForgeLevel: (quickForgeLevel: number) => void;
  coleQuickForge: boolean;
  setColeQuickForge: (coleQuickForge: boolean) => void;
}

const COLE_QUICK_FORGE_TOOLTIP =
  "Mayor Cole's Molten Forge perk reduces forge times by 25% (stacks multiplicatively with HotM Quick Forge).";

const TimeFilters: React.FC<TimeFilterToggles> = ({
  quickForgeLevel,
  setQuickForgeLevel,
  coleQuickForge,
  setColeQuickForge,
}: TimeFilterToggles) => {
  const reductionPercent =
    Math.round((1 - getQuickForgeMultiplier(quickForgeLevel)) * 1000) / 10;

  return (
    <FormGroup sx={{ width: '100%' }}>
      <Box sx={{ px: 0.5, pt: 0.5 }}>
        <Typography variant="body2" id="quick-forge-level-label">
          Quick Forge Level: {quickForgeLevel} (
          {quickForgeLevel === 0 ? 'Off' : `-${reductionPercent}%`})
        </Typography>
        <Slider
          value={quickForgeLevel}
          min={0}
          max={20}
          step={1}
          marks={[
            { value: 0, label: '0' },
            { value: 10, label: '10' },
            { value: 20, label: '20' },
          ]}
          valueLabelDisplay="auto"
          aria-labelledby="quick-forge-level-label"
          onChange={(_, value) => {
            if (typeof value === 'number') {
              setQuickForgeLevel(value);
            }
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <FormControlLabel
          control={
            <Switch
              checked={coleQuickForge}
              onChange={(_, checked) => setColeQuickForge(checked)}
            />
          }
          label="Cole Quick Forge"
          sx={{ mr: 0 }}
        />
        <Tooltip title={COLE_QUICK_FORGE_TOOLTIP} arrow>
          <IconButton
            size="small"
            aria-label="Cole Quick Forge info"
            sx={{ p: 0.25, color: 'text.secondary' }}
          >
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </FormGroup>
  );
};

export default TimeFilters;
