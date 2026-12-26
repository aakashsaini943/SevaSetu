# SevaSetu link review

26 December 2026 • Pre-publication review

| Metric | Count |
|---|---:|
| Service entries | 180 |
| Categories | 20 |
| Unique primary destinations | 108 |
| Additional destinations for forms, checklists and related tasks | 15 |
| Distinct primary and additional destinations | 123 |
| Primary URLs with an HTTP 200 response | 82 |
| Direct destination URLs reviewed for service relevance and response | 42 |
| Direct entry routes including pending checks | 53 |
| Shared or fallback portal entries | 127 |
| Distinct portal fallback URLs | 56 |
| Redirected primary URLs | 13 |
| Primary URLs returning 404 or 410 | 0 |
| Primary URLs with other failures or no response | 26 |
| Primary URLs used by at least one pending entry | 44 |
| Entries with a destination check | 76 |
| Entries requiring manual verification | 104 |

**Release status — hold for review.** The target of more than 100 verified official destinations has not been established. HTTP success measures reachability. It can include login screens or JavaScript shells. A checked destination had a successful response and a matching official page title, menu link or supporting official instructions. No account was created, no application was submitted and no payment, identity or OTP flow was tested. A reviewed route is not a guarantee that a service is currently accepting applications.

Checks used public GET requests with redirect inspection, official navigation links and web search. The CSV records the local HTTP probe even where a search index could see the page. A zero means no response. Access blocks and upstream errors remain pending, not confirmed dead. The UPSC authentication redirect is recorded without temporary parameters. The LPG page returning 404 was replaced with the ministry scheme listing. A ration distribution deep link redirected to HTTP and was replaced with the department portal. A hospital directory returned a maintenance page and was replaced with an NHA portal pending manual review.

## Review procedure

Open the destination on desktop and a phone. Confirm the responsible authority, final HTTPS domain, exact menu path and service mode. Verify document requirements, fees and timing from current official notices. Keep any uncertain fields unset. Update data/sources.json, record dated evidence and rebuild. Never store a session URL. See link-validation.csv for all entry-level results and resources.

## Manual verification queue

| ID | Service | HTTP | Destination |
|---:|---|---:|---|
| 2 | Update Aadhaar Address | 200 | https://myaadhaar.uidai.gov.in/ |
| 5 | Order Aadhaar PVC Card | 200 | https://myaadhaar.uidai.gov.in/ |
| 6 | Check PVC Card Order Status | 200 | https://myaadhaar.uidai.gov.in/ |
| 7 | Verify Aadhaar Number | 200 | https://myaadhaar.uidai.gov.in/ |
| 8 | Verify Mobile Number and Email | 200 | https://myaadhaar.uidai.gov.in/ |
| 9 | Retrieve Lost Aadhaar Number | 200 | https://myaadhaar.uidai.gov.in/ |
| 10 | Generate Virtual ID | 200 | https://myaadhaar.uidai.gov.in/ |
| 11 | Lock / Unlock Biometrics | 200 | https://myaadhaar.uidai.gov.in/ |
| 12 | Check Authentication History | 200 | https://myaadhaar.uidai.gov.in/ |
| 15 | Aadhaar Document Update | 200 | https://myaadhaar.uidai.gov.in/ |
| 16 | New Voter Registration – Form 6 | 406 | https://voters.eci.gov.in/ |
| 17 | Overseas Voter Registration – Form 6A | 406 | https://voters.eci.gov.in/ |
| 18 | Voter Deletion / Objection – Form 7 | 406 | https://voters.eci.gov.in/ |
| 19 | Voter ID Correction – Form 8 | 406 | https://voters.eci.gov.in/ |
| 20 | Change Voter Address | 406 | https://voters.eci.gov.in/ |
| 21 | Update Voter Photograph | 406 | https://voters.eci.gov.in/ |
| 22 | Replacement Voter ID | 406 | https://voters.eci.gov.in/ |
| 23 | Download e-EPIC | 406 | https://voters.eci.gov.in/ |
| 24 | Track Application Status | 406 | https://voters.eci.gov.in/ |
| 26 | Download Electoral Roll | 406 | https://voters.eci.gov.in/ |
| 27 | Find Polling Station | 406 | https://voters.eci.gov.in/ |
| 28 | Find BLO / ERO | 406 | https://voters.eci.gov.in/ |
| 29 | Check Election Results | 406 | https://results.eci.gov.in/ |
| 30 | Register Election Complaint | 406 | https://voters.eci.gov.in/ |
| 32 | PAN Card Correction | 200 | https://tinpan.proteantech.in/services/pan/pan-index |
| 34 | Download e-PAN | 200 | https://www.protean-tinpan.com/ |
| 39 | Check Aadhaar PAN Link Status | 200 | https://www.incometax.gov.in/ |
| 40 | File Income Tax Return | 200 | https://www.incometax.gov.in/ |
| 41 | Check Income Tax Refund | 200 | https://www.incometax.gov.in/ |
| 42 | Download Form 26AS | 200 | https://www.incometax.gov.in/ |
| 43 | UP Old Age Pension Application | 503 | https://sspy-up.gov.in/ |
| 44 | UP Widow Pension Application | 503 | https://sspy-up.gov.in/ |
| 45 | UP Disability Pension Application | 503 | https://sspy-up.gov.in/ |
| 46 | UP Leprosy Pension Information | 503 | https://sspy-up.gov.in/ |
| 47 | Pension Application Status | 503 | https://sspy-up.gov.in/ |
| 48 | Pension Beneficiary List | 503 | https://sspy-up.gov.in/ |
| 49 | Pension Payment Status | 503 | https://pfms.nic.in/ |
| 50 | Pension Applicant Login | 503 | https://sspy-up.gov.in/ |
| 51 | Pension Aadhaar Authentication | 503 | https://sspy-up.gov.in/ |
| 54 | National Social Assistance Programme | 503 | https://nsap.nic.in/ |
| 55 | Income Certificate Application | 200 | https://esathi.up.gov.in/citizenservices/login/login.aspx |
| 56 | Caste Certificate Application | 200 | https://esathi.up.gov.in/citizenservices/login/login.aspx |
| 57 | Domicile Certificate Application | 200 | https://esathi.up.gov.in/citizenservices/login/login.aspx |
| 58 | EWS Certificate Information | 200 | https://eDistrict.up.gov.in/eDistrictup/Services/services_hi.aspx#!/online_sewayein |
| 59 | Solvency Certificate | 200 | https://esathi.up.gov.in/citizenservices/login/login.aspx |
| 65 | Download Approved Certificates | 200 | https://esathi.up.gov.in/citizenservices/login/login.aspx |
| 67 | New Ration Card Application | 200 | https://esathi.up.gov.in/citizenservices/login/login.aspx |
| 70 | Ration Card Correction | 200 | https://fcs.up.gov.in/ |
| 71 | Add Family Member | 200 | https://fcs.up.gov.in/ |
| 72 | Remove Family Member | 200 | https://fcs.up.gov.in/ |
| 73 | Ration Card e-KYC Information | 200 | https://nfsa.gov.in/ |
| 74 | Ration Distribution Details | 200 | https://fcs.up.gov.in/ |
| 78 | Check Khasra Details | 200 | https://upbhulekh.gov.in/ |
| 83 | Property Registration Appointment | 200 | https://www.igrsup.gov.in/igrsup/defaultAction.action |
| 84 | Check Revenue Court Case | 503 | https://vaad.up.gov.in/en-in/Default_Eng.aspx |
| 85 | Mutation Application Information | 503 | https://vaad.up.gov.in/en-in/Default_Eng.aspx |
| 86 | Apply for Learner Licence | 200 | https://sarathi.parivahan.gov.in/ |
| 87 | Apply for Driving Licence | 200 | https://sarathi.parivahan.gov.in/ |
| 88 | Driving Licence Renewal | 200 | https://sarathi.parivahan.gov.in/ |
| 89 | Duplicate Driving Licence | 200 | https://sarathi.parivahan.gov.in/ |
| 90 | Driving Licence Address Change | 200 | https://sarathi.parivahan.gov.in/ |
| 91 | Driving Licence Application Status | 200 | https://sarathi.parivahan.gov.in/ |
| 92 | Book Driving Test Slot | 200 | https://sarathi.parivahan.gov.in/ |
| 93 | Vehicle Registration Details | 503 | https://parivahan.gov.in/ |
| 94 | Transfer Vehicle Ownership | 200 | https://vahan.parivahan.gov.in/vahanservice/ |
| 98 | Apply for Fresh Passport | 403 | https://www.passportindia.gov.in/ |
| 99 | Passport Reissue | 403 | https://www.passportindia.gov.in/ |
| 100 | Passport Appointment | 403 | https://www.passportindia.gov.in/ |
| 101 | Track Passport Application | 403 | https://www.passportindia.gov.in/ |
| 102 | Police Clearance Certificate | 403 | https://www.passportindia.gov.in/psp/ApplyPCC |
| 103 | Passport Fee Calculator | 403 | https://www.passportindia.gov.in/psp/FeeCalculator |
| 104 | Locate Passport Seva Kendra | 403 | https://www.passportindia.gov.in/ |
| 105 | PM Kisan Registration | 503 | https://pmkisan.gov.in/ |
| 106 | PM Kisan Beneficiary Status | 503 | https://pmkisan.gov.in/beneficiarystatus_new.aspx |
| 107 | PM Kisan Beneficiary List | 503 | https://pmkisan.gov.in/ |
| 108 | PM Kisan e-KYC | 503 | https://pmkisan.gov.in/ |
| 109 | PM Kisan Registration Status | 503 | https://pmkisan.gov.in/FarmerStatus.aspx |
| 112 | Kisan Credit Card Information | 503 | https://pmkisan.gov.in/Documents/kcc.pdf |
| 114 | Ayushman Card Eligibility | 200 | https://beneficiary.nha.gov.in/ |
| 115 | Download Ayushman Card | 200 | https://beneficiary.nha.gov.in/ |
| 117 | Find Empanelled Hospital | 200 | https://pmjay.nha.gov.in/ |
| 118 | Create ABHA Health ID | 200 | https://abha.abdm.gov.in/ |
| 119 | Download ABHA Card | 200 | https://abha.abdm.gov.in/ |
| 122 | UDID Disability Card Application | 503 | https://www.swavlambancard.gov.in/ |
| 123 | UP Scholarship Registration | 503 | https://scholarship.up.gov.in/ |
| 124 | UP Scholarship Login | 503 | https://scholarship.up.gov.in/ |
| 125 | UP Scholarship Status | 503 | https://scholarship.up.gov.in/ |
| 129 | CBSE Result | 403 | https://results.digilocker.gov.in/ |
| 133 | NTA Examination Portal | 503 | https://nta.ac.in/ |
| 140 | UPSSSC Recruitment | 503 | https://upsssc.gov.in/ |
| 148 | PF Withdrawal Claim | 200 | https://unifiedportal-mem.epfindia.gov.in/ |
| 149 | Check PF Claim Status | 200 | https://unifiedportal-mem.epfindia.gov.in/ |
| 150 | PF Transfer | 200 | https://unifiedportal-mem.epfindia.gov.in/ |
| 151 | EPFO Grievance | 503 | https://epfigms.gov.in/ |
| 154 | UP Labour Card Registration | 200 | https://upbocw.in/ |
| 155 | Labour Card Renewal | 200 | https://upbocw.in/ |
| 160 | Electricity Connection Status | 200 | https://jhatpatportal.uppcl.org/jhatpat/ |
| 162 | Government Payment Status | 503 | https://pfms.nic.in/ |
| 163 | DBT Scheme Information | 503 | https://dbtbharat.gov.in/ |
| 167 | Udyam MSME Registration | 403 | https://udyamregistration.gov.in/udyamregistration.aspx |
| 168 | Verify Udyam Registration | 403 | https://www.udyamregistration.gov.in/Udyam_Verify.aspx |
| 172 | UP Police Citizen Services | Timeout | https://uppolice.gov.in/ |
| 178 | Government Scheme Finder | 403 | https://www.myscheme.gov.in/ |
| 179 | Railway Ticket Booking | 503 | https://www.irctc.co.in/ |
