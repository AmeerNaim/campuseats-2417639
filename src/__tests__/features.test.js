import { describe, it, expect } from 'vitest'
import { updateRecentList } from '../features.js'

describe('updateRecentList (Recently Viewed)', () => {
  it('places the newly viewed vendor first and removes duplicates', () => {
    const initial = [
      { id: 'v1', name: 'Warung Selera Timur' },
      { id: 'v2', name: 'Kafe Ali' },
    ]
    const updated = updateRecentList(initial, { id: 'v2', name: 'Kafe Ali' })
    expect(updated.map((v) => v.id)).toEqual(['v2', 'v1'])
  })

  it('caps the list at 5 items and drops the oldest entry', () => {
    const initial = [
      { id: 'v5', name: 'V5' },
      { id: 'v4', name: 'V4' },
      { id: 'v3', name: 'V3' },
      { id: 'v2', name: 'V2' },
      { id: 'v1', name: 'V1' },
    ]
    const updated = updateRecentList(initial, { id: 'v6', name: 'V6' })
    expect(updated).toHaveLength(5)
    expect(updated[0].id).toBe('v6')
    expect(updated.find((v) => v.id === 'v1')).toBeUndefined()
  })

  it('returns an unchanged copy when given an invalid or missing item (edge case)', () => {
    const initial = [{ id: 'v1', name: 'Warung Selera Timur' }]
    expect(updateRecentList(initial, null)).toEqual(initial)
    expect(updateRecentList(initial, {})).toEqual(initial)
  })
})