/** Returns row[field_lang], falling back to the other language, then ''. */
export function pick(row, field, lang) {
  if (!row) return ''
  const other = lang === 'ar' ? 'en' : 'ar'
  return row[`${field}_${lang}`] || row[`${field}_${other}`] || ''
}
