export function abbreviateNumber(value) {
  if (value === null || value === undefined || isNaN(value)) return '₹0.00';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1000000) {
    return sign + '₹' + (abs / 1000000).toFixed(2) + 'M';
  } else if (abs >= 1000) {
    return sign + '₹' + (abs / 1000).toFixed(2) + 'K';
  } else {
    return (value < 0 ? '-₹' : '₹') + abs.toFixed(2);
  }
}

export function fullNumber(value) {
  if (value === null || value === undefined || isNaN(value)) return '₹0.00';
  return (value < 0 ? '-₹' : '₹') + Math.abs(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });
}

/**
 * Smart format holdings amount
 * - Very small numbers (< 0.000001): use scientific notation
 * - Otherwise: up to 8 decimal places, trimming trailing zeros
 */
export function formatHolding(number) {
  if (number === null || number === undefined || isNaN(number)) return '0';
  if (number === 0) return '0';
  
  const absNum = Math.abs(number);
  
  if (absNum < 0.000001) {
    return number.toExponential(4);
  }
  
  // Format with up to 8 decimal places, trim trailing zeros
  const fixed = number.toFixed(8);
  return parseFloat(fixed).toString();
}
