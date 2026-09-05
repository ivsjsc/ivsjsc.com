# Error & Edge Case Catalog

Representative cases that must have a designed recovery state:

- QR payment cannot be confirmed
- Network disconnected
- Sync failed
- Product out of stock
- Duplicate barcode
- Invalid amount
- Inventory conflict
- Daily closing blocked because data needs review
- Invoice processing error

Never expose raw developer errors to end users.
