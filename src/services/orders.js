import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  updateDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (s) =>
  s.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0))

export function placeOrder(order) {
  return addDoc(collection(db, 'orders'), {
    ...order,
    status: 'Received',
    createdAt: serverTimestamp(),
  })
}

export async function placeOrders(user, cart, details) {
  const byVendor = new Map()
  for (const entry of cart) {
    const { item, qty } = entry
    const vendorId = item.vendorId
    if (!byVendor.has(vendorId)) {
      byVendor.set(vendorId, {
        vendorId,
        vendorName: item.vendorName || '',
        items: [],
        total: 0,
      })
    }
    const group = byVendor.get(vendorId)
    group.items.push({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      qty,
    })
    group.total += Number(item.price) * qty
  }

  const batch = writeBatch(db)
  for (const group of byVendor.values()) {
    const ref = doc(collection(db, 'orders'))
    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.studentName || user.displayName || '',
      mahallah: details.mahallah || '',
      pickupTime: details.pickupTime || '',
      vendorId: group.vendorId,
      vendorName: group.vendorName,
      items: group.items,
      total: Number(group.total.toFixed(2)),
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }
  await batch.commit()
}

export function subscribeToOrders(uid, onData, onError) {
  const q = query(collection(db, 'orders'), where('studentUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export const subscribeToMyOrders = subscribeToOrders

export function subscribeToVendorOrders(vendorId, onData, onError) {
  const q = query(collection(db, 'orders'), where('vendorId', '==', vendorId))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, 'orders', orderId), { status })

export const changePickupTime = (orderId, pickupTime) =>
  updateDoc(doc(db, 'orders', orderId), { pickupTime })

export const cancelOrder = (orderId) =>
  updateDoc(doc(db, 'orders', orderId), { status: 'Cancelled' })