import { useContext } from 'react';
import { CommandPaletteContext } from '../context/contexts';

export const useCommandPalette = () => useContext(CommandPaletteContext);
