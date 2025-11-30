// Utility functions for Vietnamese text processing

/**
 * Remove Vietnamese accents/diacritics from a string
 * @param str - String with Vietnamese accents
 * @returns String without accents
 */
export function removeVietnameseAccents(str: string): string {
  if (!str) return '';
  
  // Normalize to NFD (decomposed form) and remove combining diacritical marks
  str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  // Handle special Vietnamese characters that don't decompose
  const replacements: Record<string, string> = {
    'đ': 'd',
    'Đ': 'D',
    'ð': 'd',
    'Ð': 'D',
  };
  
  return str.replace(/[đĐðÐ]/g, (char) => replacements[char] || char);
}

/**
 * Get the last name (surname) from a Vietnamese full name
 * In Vietnamese names, the last token is typically the given name (tên gọi)
 * @param fullName - Full Vietnamese name
 * @returns Last token of the name
 */
export function getVietnameseGivenName(fullName: string): string {
  if (!fullName) return '';
  const tokens = fullName.trim().split(/\s+/);
  return tokens[tokens.length - 1] || '';
}

/**
 * Compare two Vietnamese names for sorting
 * @param nameA - First name
 * @param nameB - Second name
 * @param ascending - Sort direction
 * @returns Comparison result
 */
export function compareVietnameseNames(
  nameA: string,
  nameB: string,
  ascending: boolean = true
): number {
  const givenNameA = removeVietnameseAccents(getVietnameseGivenName(nameA)).toLowerCase();
  const givenNameB = removeVietnameseAccents(getVietnameseGivenName(nameB)).toLowerCase();
  
  const comparison = givenNameA.localeCompare(givenNameB, 'en');
  return ascending ? comparison : -comparison;
}
