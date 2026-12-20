import { useEffect, useState } from 'react'
import AddressForm from './AddressForm'

const key = 'kickdrop:v1:addresses'
const defaults = [{ id: 'aarav', name: 'Aarav Sharma', line: '12 MG Road', city: 'Hyderabad', state: 'Telangana', pincode: '500081', phone: '9876543210' }, { id: 'diya', name: 'Diya Mehta', line: '45 Park Street', city: 'Kolkata', state: 'West Bengal', pincode: '700016', phone: '9876543211' }]

function loadAddresses() { try { const saved = window.localStorage.getItem(key); return saved ? JSON.parse(saved) : defaults } catch { return defaults } }
function saveAddresses(addresses) { try { window.localStorage.setItem(key, JSON.stringify(addresses)) } catch { /* unavailable storage is fine for the demo */ } }

function AddressSection({ selected, onSelect, onAddressChange, disabled = false }) {
  const [addresses, setAddresses] = useState(loadAddresses)
  const [editing, setEditing] = useState(false)
  useEffect(() => saveAddresses(addresses), [addresses])
  const current = addresses.find((address) => address.id === selected) || addresses[0]
  useEffect(() => { if (current) onAddressChange?.(`${current.name}, ${current.line}, ${current.city} ${current.pincode}`) }, [current, onAddressChange])

  function addAddress(address) { const next = { ...address, id: `address-${Date.now()}` }; setAddresses((items) => [...items, next]); onSelect(next.id); setEditing(false) }

  return <section className="address-section"><div className="checkout-section-heading"><h2>Delivery address</h2>{current && <button className="text-button" type="button" onClick={() => setEditing((value) => !value)} disabled={disabled}>{editing ? 'Close' : 'Change'}</button>}</div>{current && <div className="selected-address"><strong>{current.name}</strong><span>{current.line}, {current.city}</span><span>{current.state} {current.pincode}</span></div>}{(editing || !current) && <fieldset className="address-choices"><legend>Choose a saved address</legend>{addresses.map((address) => <label key={address.id}><input type="radio" name="saved-address" checked={selected === address.id} onChange={() => onSelect(address.id)} disabled={disabled} />{address.name}, {address.line}, {address.city} {address.pincode}</label>)}<button className="button button-outline" type="button" onClick={() => setEditing('new')} disabled={disabled}>Add new address</button>{editing === 'new' && <AddressForm onSave={addAddress} disabled={disabled} />}</fieldset>}</section>
}

export default AddressSection
