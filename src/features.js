export function updateRecentList(currentList, item, maxItems = 5) {
  if (!item || !item.id) return Array.isArray(currentList) ? [...currentList] : []
  const list = Array.isArray(currentList) ? currentList : []
  const withoutDuplicate = list.filter((entry) => entry.id !== item.id)
  return [item, ...withoutDuplicate].slice(0, maxItems)
}