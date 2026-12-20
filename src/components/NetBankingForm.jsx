const banks = ['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank']
const allBanks = [...banks, 'Bank of Baroda', 'Canara Bank', 'Punjab National Bank', 'IndusInd Bank', 'Yes Bank', 'IDFC First Bank', 'Federal Bank', 'RBL Bank', 'Union Bank of India', 'Indian Bank']

function NetBankingForm({ value, onChange, disabled }) {
  return <div className="payment-fields"><fieldset><legend>Popular banks</legend><div className="bank-grid">{banks.map((bank) => <label key={bank}><input type="radio" name="popular-bank" checked={value === bank} onChange={() => onChange(bank)} disabled={disabled} />{bank}</label>)}</div></fieldset><label>All banks<select value={value} onChange={(event) => onChange(event.target.value)} disabled={disabled}><option value="">Choose a bank</option>{allBanks.map((bank) => <option key={bank}>{bank}</option>)}</select></label></div>
}

export default NetBankingForm
