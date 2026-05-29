# Demo Profiles

The app now supports one horizontal base demo plus regulated vertical demos from the same UI and evidence model.

## Routes

| Demo | Route |
| --- | --- |
| Demo launcher | `/?launcher=1` |
| Base persona demo | `/` |
| CTO release room | `/?persona=cto` |
| CFO investment control | `/?persona=cfo` |
| CISO forensic replay | `/?persona=ciso` |
| Regulated horizontal demo | `/?mode=regulated` |
| Insurance claims | `/?mode=regulated&vertical=insurance` |
| Accounting and audit | `/?mode=regulated&vertical=accounting` |
| Legal services | `/?mode=regulated&vertical=legal` |
| Healthcare | `/?mode=regulated&vertical=healthcare` |
| Internal truth mode | Add `internal=1` to any route |

## Positioning

Company-level frame:

> Weilliptic is the verifiable system of record for all AI activities.

Base demo:

- AI engineering spend and code provenance.
- Persona lenses for Engineer, Director, VP/CTO, CFO, CISO, CIO, and Chief AI Officer.
- VP/CTO and CFO lead with outcome/evidence surfaces; platform health is lower in the executive flow.
- CTO, CFO, and CISO routes include drilldown surfaces for PR proof, chargeback, and forensic replay.

Regulated demo:

- Verifiable evidence for regulated AI decisions and agentic workflows.
- Persona lenses for Reviewer, Business Owner, Compliance, Legal, Insurer, and CISO.
- The regulated workflow replay leads the demo; platform health is context at the bottom.
- Each regulated vertical includes a workflow-specific replay detail under the lead panel.

Vertical demos:

- Insurance: claim reserve and settlement recommendation.
- Accounting: month-end reconciliation and journal-entry support.
- Legal: matter diligence issue list.
- Healthcare: clinical note and coding support.

## Internal Mode

Customer mode hides labels such as `SEEDED`, `ROADMAP`, and `Widget Source Matrix`.

Internal mode shows:

- Demo Ladder.
- Widget Source Matrix.
- Source labels and live/seeded/gated/roadmap truth.
- Strict-live toggle.

Use internal mode with vertical profiles when reviewing build gaps:

```text
/?internal=1&mode=regulated&vertical=insurance
```
