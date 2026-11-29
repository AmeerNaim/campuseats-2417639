import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snap) => {
      if (snap.exists()) {
        onData(snap.data().items || [])
      } else {
        onData([])
      }
    },
    onError,
  )
}

export async function recordRecentVendor(uid, vendor) {
  const ref = doc(db, 'recent', uid)
  const snap = await getDoc(ref)
  const existing = snap.exists() ? snap.data().items || [] : []
  const filtered = existing.filter((item) => item.id !== vendor.id)
  const updated = [
    { id: vendor.id, name: vendor.name, location: vendor.location },
    ...filtered,
  ].slice(0, 5)
  await setDoc(ref, { items: updated }, { merge: true })
}

export async function clearRecentVendors(uid) {
  await setDoc(doc(db, 'recent', uid), { items: [] })
}