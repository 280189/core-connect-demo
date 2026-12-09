# Core Connect Empowerment · Public Interactive Demonstration

**Public fictional-data demo only.** No production identity, regulated payroll, financial transactions, private employee information, client records, real transportation dispatch, or investor authorization is provided by GitHub Pages.

## Live portal entry points

| Portal | Public URL |
| --- | --- |
| Main Atelier | https://280189.github.io/core-connect-demo/ |
| Individual | https://280189.github.io/core-connect-demo/employee/ |
| Employer | https://280189.github.io/core-connect-demo/employer/ |
| Recruitment Specialist | https://280189.github.io/core-connect-demo/recruiter/ |
| Master Architect | https://280189.github.io/core-connect-demo/master/ |
| Monthly Investor Dashboard | https://280189.github.io/core-connect-demo/investor/ |

## Eight investor measures

The Investor Portal models exactly eight monthly measures:

1. Employer Pipeline — qualified opportunities and stage movement
2. Active Accounts — employers generating active work
3. Workers Deployed — temporary and temp-to-hire workforce
4. Billing + Collections — invoices issued and cash received
5. Net Contribution — recognized account revenue less directly attributable delivery costs
6. Acquisition Efficiency — source spend divided by placements and directional revenue-to-spend
7. Capital Used / Remaining — cumulative monthly draws and committed capital balance
8. Revenue Replacing Capital — share of operating costs supported by earned revenue

All values are **synthetic example inputs** that may be edited for an illustrative reporting scenario. They are not Core Connect's real financial data. The investor can inspect formulas, select monthly periods, edit relevant numbers, compare changes, review local events and export CSV. This public dashboard intentionally has no real investor login.

## Try the shared cross-portal demonstrations

For an interactive same-browser workflow, open the portals in tabs within **the same browser profile and origin**:

### Candidate workflow
1. Individual Portal → My Home or My Work → **Connected Individual Workflow** → submit interest in the sample JobOrder.
2. Recruitment Portal → Overview or Candidates → **Connected Specialist Workflow** → screen that fictional application.
3. Employer Portal → Employer Home or Candidate Review → **Connected Employer Workflow** → approve the fictional placement or decline.
4. Investor Portal → read the audit-style activity and any updated placement/deployment numbers.

### Reliable Rides
1. Individual Portal → Connected Individual Workflow → request a shift-linked sample trip.
2. Recruitment Specialist → Connected Specialist Workflow → approve operational eligibility.
3. Employer → Connected Employer Workflow → approve the employer's independent one-third contribution.
4. Individual Portal → observe both approval statuses and the three exact cost shares.

There is **no dispatch, ride booking, payment, payroll deduction, or actual transportation authorization.**

### Invoice → Investor reporting
1. Employer → Connected Employer Workflow → create an example invoice.
2. Click **Issue fictional invoice**; the illustrative investor month increases its invoiced total.
3. Click **Record collection**; the illustrative investor month increases its collected total.
4. Investor Portal → inspect Billing + Collections and the linked event history.

Only example invoice/collection statuses and amounts created in the **Connected Employer Workflow** are added to the illustrative investor month automatically; existing employer demonstration invoice records are not an operational ledger.

## Data model and limitations

- `operating-evidence.js` models monthly investor financial and workforce aggregates.
- `linked-workflows.js` models the same-browser JobOrder, application, ride and invoice transitions across role portals.
- Portal native apps keep their pre-existing example data independent from the connected demonstration section.
- Browser `localStorage` persists synthetic demo records on the same origin and browser profile. Multiple tabs in that profile can update; different browsers/devices will **not** share changes.
- Data can be cleared by browser storage reset. No server database, real authentication, account-level permissions, private investor room or customer record synchronization exists.
- **Never enter confidential or real commercial, investor, employee, financial or EAP information.**

## Validation

GitHub Actions `Validate Core Connect demos` checks app syntax, inline scripts, portal entry points, eight investor measures and connected cross-role workflow transitions. `Publish Core Connect Empowerment demo` uploads the static site to GitHub Pages.

Production engineering is managed separately in the private `core-connect-platform` repository. A passing public demo deployment is not production go-live authorization.
