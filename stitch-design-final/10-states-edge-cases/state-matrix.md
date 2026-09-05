# UI State Matrix

Every important business screen/component must support the states that apply:

| State | Requirement |
|---|---|
| Default | Normal usable state |
| Loading | Show progress without blocking unnecessarily |
| Empty | Explain what is missing + next action |
| Error | Explain what happened + recovery action |
| Offline | Core selling flow remains usable where supported |
| Syncing | Clearly show background synchronization |
| Sync pending | Local changes waiting to sync |
| Success | Confirm completed operation |
| Warning | Actionable attention state |
| Disabled | Unavailable action; explain reason when useful |
| Confirmation | Explicit confirmation for meaningful risk |

High-risk domains: revenue, cash, bank transfer, inventory, debt, invoice, tax/compliance.
