const currency = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })

export const formatPrice = (value) => currency.format(value)
