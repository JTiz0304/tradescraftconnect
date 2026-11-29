# TradesCraftConnect soft rollout sign-off

Test the current production release at https://www.tradescraftconnect.com.
Use one regular browser for the employer and one incognito browser for the member.
Tabs in the same browser session share a login. Check “Signed in as” before every send.

| Session | Account | Role |
| --- | --- | --- |
| Regular browser | An owned employer test address | Employer / administrator |
| Incognito browser | A different owned member test address | Disposable member |

Use only email addresses you own. Never use a mistyped address.
Email notifications link into the app. Write replies in the app as the intended
account; replying to a notification email is not an in-app message.

## Final live tests — pending tester confirmation

1. Account access: with an additional address you own, sign up, accept the policies,
   receive confirmation, complete onboarding, sign out and sign back in. Request a
   password reset and verify the new password works. Blank/invalid emails and a
   signup password shorter than eight characters should be blocked. Ordinary
   members visiting `/dashboard/admin/reports` or `/dashboard/admin/certifications`
   must receive the administrator-access screen, without report/document data.
2. Hiring: post a clearly named pilot test job as employer; find, save and apply as
   member. Confirm the application appears for the employer. Review/change its
   status and confirm the member sees the correct status and email. Close the test
   job and verify new applications and closed-conversation sends are blocked.
3. Messages: use the existing test conversation while it remains open, or the new
   test application. Send from employer to member, close the sender page immediately,
   and confirm one notification with a working production link. Then confirm the
   incognito header shows the member email and send a new reply from that
   session. Close it and confirm one notification reaches the employer inbox.
   Reading the thread should update the Messages count. Reopening or refreshing
   must not send duplicates. Reading older messages should not jump to the bottom
   every five seconds when no new message arrives.
4. Email preferences: turn optional email off on the recipient, send a fresh test
   message, and confirm it appears in-app without a notification email. Re-enable
   the preference and confirm a new message generates one email. Previously skipped
   events should not be replayed.
5. Credentials: upload an obviously marked test document as the member. Confirm
   Pending on the member profile and in Certification Review. View it as admin,
   approve it, and confirm the status, public certification display and email.
   Repeat with a separate test document for rejection. The uploaded file and
   review notes must stay private; public profiles show verified summaries only.
   Do not approve fabricated credentials belonging to real pilot members.
6. Safety: submit a clearly marked test profile report and job report. Confirm each
   reaches the admin queue. Save private notes, review, resolve and dismiss; notes
   should persist. All retains history, including dismissed reports. Suspend only
   the disposable test member, confirm its paused screen and essential pause email even if
   optional emails are off, then Lift Suspension. Use Check access again and confirm
   restored access and one restoration email. Dismiss/Resolve alone do not restore
   access. Repeat Lift Suspension on an already active member: no duplicate email.
7. Mobile: repeat login, navigation, job search/application, message send, profile
   editing and a small document upload on a phone. Check for clipped controls or
   sideways scrolling. Confirm the account label and menu remain usable.
8. Cleanup: restore the test member, re-enable its preferred email setting, dismiss
   controlled reports, close test jobs, and delete test credential entries/files.
   Keep report and delivery history. Report failures with account, page, action and
   approximate time; never send passwords or API keys.

## Operator checks after the tester finishes

- Review delivery statuses and scheduler responses using EMAIL_DELIVERY_RUNBOOK.md.
  No overdue queued/pending/failed or needs_review item may remain unexplained.
  Confirm one delivery/provider ID per event in both directions.
- Review production error logs and confirm canonical email links and Auth redirects
  stay on www.tradescraftconnect.com. Check privacy, terms, community standards,
  support contact and unauthorized worker rejection.
- Before inviting outside users, choose the production plan and enable
  leaked-password protection (Pro required).
  Free projects can pause after a week of inactivity. A paid upgrade needs the
  owner’s decision; it has not been purchased or enabled by this release.
- Confirm the monitored support address and who handles pilot reports. Start with
  5–10 trusted testers in a limited area/trade once the checks pass. Review failures
  and feedback daily before expanding. Prepare an isolated staging database before
  schema experiments or a broader release; previews currently use production data.

References: https://supabase.com/pricing and
https://supabase.com/docs/guides/auth/password-security
