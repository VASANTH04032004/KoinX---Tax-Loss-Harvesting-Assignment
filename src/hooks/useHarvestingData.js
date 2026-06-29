import { useHarvesting } from '../context/HarvestingContext';

/**
 * Custom hook for convenient access to harvesting context
 * Re-exports all context values with destructuring support
 */
export function useHarvestingData() {
  return useHarvesting();
}
