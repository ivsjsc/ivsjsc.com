# Data Behavior Notes

## Sale completed
→ revenue updated  
→ inventory reduced  
→ payment recorded  
→ debt updated if applicable  
→ compliance record prepared  
→ activity history recorded

## Receive stock completed
→ inventory increased  
→ supplier debt updated if applicable  
→ cash/payment record updated  
→ activity history recorded

## Stock adjustment
→ never overwrite history  
→ create explicit adjustment record

## Daily closing
→ compare system cash vs actual cash  
→ record discrepancy and reason
