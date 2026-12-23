# CVs with and without project examples

Provide two project-based and two responsibilities-only synthetic CVs per bundled offer. Include both a project described outside the CV and an application with no project example at all. Never present generic responsibilities as a project or infer a result from them. Keep prepared quotes traceable to their source. Keep the existing immutable PDF attachments and IDs. Preserve custom submissions, recruiter decisions, invitations, scores, drafts and local edits. Check all six roles, both CV reading paths, reload, evidence and the full repository gate.

Reuse the screening card, C18 quote dialog and existing record CV viewer. The task changes fixture content and the labels for available or missing evidence, with no change to layout or styles.

## Verification

The default scenario contains 12 project CVs and 12 responsibilities-only CVs. Six candidates in the latter group describe a project in their answer and six give no project example in any submitted material. All content is synthetic. Existing scoring values are fixed and were not recalculated.

Reviewed the original 24-record JSON against the new scenario. Loading untouched fixtures yielded the same data as fresh initialization. Tests preserve edited CVs and prior decisions, check source excerpts and compare the application tabs with the list. The updated export round-tripped through the scenario parser and the text archive matched the 24 stored CVs byte for byte with a final newline.

The final Node 24 run of PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify passed 37 unit tests and 48 Chrome journeys, including all six offers and narrow layouts. Earlier runs encountered contention for the preview port and an invitation focus failure while the invitation flow was changing. Both cleared on the final run.
