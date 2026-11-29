import { collection, doc, onSnapshot, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ ...d.data(), id: d.id }))),
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { ...snap.data(), id: snap.id } : null),
    onError,
  )
}

export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ ...d.data(), id: d.id, vendorId }))),
    onError,
  )
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  vendors.forEach((rawVendor, index) => {
    const { menu = [], id, vendorId, ...vendorData } = rawVendor
    const docId =
      id ||
      vendorId ||
      vendorData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') ||
      `vendor-${index + 1}`

    batch.set(doc(db, 'vendors', docId), { ...vendorData, id: docId })

    menu.forEach((rawItem, itemIdx) => {
      const { id: itemId, itemId: altItemId, ...itemData } = rawItem
      const menuDocId =
        itemId ||
        altItemId ||
        itemData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') ||
        `item-${itemIdx + 1}`

      batch.set(doc(db, 'vendors', docId, 'menu', menuDocId), {
        ...itemData,
        id: menuDocId,
      })
    })
  })
  await batch.commit()
}