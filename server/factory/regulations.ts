/**
 * Regulation documents (demo summaries). Not the real UN-R100 text; the revision content is a demo assumption.
 * Kept as strings instead of files so they are always bundled with the function.
 */
export const REGULATION_NOTICE =
  'NOTE: This is a demo summary. The regulation name is real, but the revision content below is a demo assumption, not actual legal text.';

export const REGULATION_OLD = `UN-R100 (Battery electric vehicle safety) — current edition, demo summary
${REGULATION_NOTICE}

5. Requirements for the rechargeable energy storage system (REESS)
5.4 Mounting
5.4.1 The REESS enclosure shall be mounted so that it is protected from direct impact.
5.4.2 Parts mounted near the REESS shall not damage the enclosure under normal use.
   (No specific clearance value or fillet radius rule is defined.)

6. Tests
6.2 Mechanical impact
6.2.1 The REESS enclosure shall not crack or leak electrolyte under the impact test.
   (Mounted parts around the REESS are out of scope of the impact test.)

8. Transitional provisions
8.1 —`;

export const REGULATION_REVISED = `UN-R100 (Battery electric vehicle safety) — revised edition, demo summary
${REGULATION_NOTICE}

5. Requirements for the rechargeable energy storage system (REESS)
5.4 Mounting
5.4.1 The REESS enclosure shall be mounted so that it is protected from direct impact.
5.4.2 Parts mounted near the REESS shall not damage the enclosure under normal use.
5.4.3 NEW: Metal parts mounted within 50 mm of the REESS enclosure shall keep a clearance of at least 8 mm to the enclosure.
5.4.3.1 NEW: For flanged brackets subject to 5.4.3, the fillet radius at the flange-to-hub transition shall not exceed 3 mm.

6. Tests
6.2 Mechanical impact
6.2.1 The REESS enclosure shall not crack or leak electrolyte under the impact test.
6.2.4 NEW: Parts subject to 5.4.3 shall show no cracking under the impact-test conditions, by analysis or by test.

8. Transitional provisions
8.1 NEW: The revision applies to new vehicle types from 2027 and to revisions of existing types.`;

/** Internal information about the target part (excerpt from the Company Brain) */
export const PART_CONTEXT = `Part FLG-SUS-001 (flange bracket, SUS304), generations: 2020 model, 2025 model.
- Mounted 32 mm from the REESS enclosure.
- Plate thickness 10 mm. Current internal recommendation: fillet R5 at the flange-to-hub transition.
- With R5 the clearance to the enclosure is 7.2 mm; with R3 it is 8.4 mm.
- Defect report FLG-2019-10: an R3 version cracked at the fillet in 2019; the fix was R5.
- The designer just changed R5 to R3 and rejected the past-defect warning, citing "the regulation changed" (ticket #128).`;
