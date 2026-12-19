export const coupons = [
  { code: 'KICK100', title: 'A little something for your first step', description: 'Take ₹100 off when your bag reaches ₹799.', type: 'flat', value: 100, minOrder: 799, expiresOn: '2027-06-30' },
  { code: 'SOLE10', title: 'Ten percent, right where it counts', description: 'Get 10% off, up to ₹150, on orders from ₹499.', type: 'percent', value: 10, maxDiscount: 150, minOrder: 499, expiresOn: '2027-06-30' },
  { code: 'DROP200', title: 'The drop gets better', description: 'Take a flat ₹200 off orders of ₹1,999 or more.', type: 'flat', value: 200, minOrder: 1999, expiresOn: '2027-06-30' },
  { code: 'DROP15', title: 'Fifteen percent off the top', description: 'Save 15%, up to ₹300, when you spend ₹1,499 or more.', type: 'percent', value: 15, maxDiscount: 300, minOrder: 1499, expiresOn: '2027-06-30' },
  { code: 'BIG500', title: 'Go big, save ₹500', description: 'A flat ₹500 off for a properly stacked ₹5,999+ bag.', type: 'flat', value: 500, minOrder: 5999, expiresOn: '2027-06-30' },
  { code: 'OLDDROP', title: 'Last season’s code', description: 'This former ₹250-off drop has now expired.', type: 'flat', value: 250, minOrder: 999, expiresOn: '2026-11-30' },
]
