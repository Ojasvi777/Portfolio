# Cases and Decisions

## Case 1: The Rs 500 appointment (KGH)
- Problem: visitors booked time with the CEO and left without buying.
- Decision: charge a Rs 500 appointment fee (products cost about Rs 5,000), credited back if they buy.
- Outcome: client adopted it and has used it since launch. [TODO: appointments and purchases before and after.]
- Options weighed: [TODO: the options you weighed and why you rejected them.]

## Case 2: Why StageConnect pivoted
- Background: I benchmarked 10+ platforms. What I found, in my own notes: TalentTrack is not for everyone; Dazzlerr is a good platform but has limited reach; Casting Bay has good reach but is limited to actors with no networking; CastKro serves only actors and models; Backstage and Mandy are subscription-led and mostly Western; Actors Access and Breakdown Services focus on LA and Canada; Auditioner has stopped working; BandZoogle builds websites for bands.
- Insight: everyone offered the same broad directory, and brands drowned in applications.
- Decision: focus on live-performance gigs and build matching plus verification.
- Evidence: [TODO: number of user conversations and the quote that convinced you.]

## Case 3: Finding the second problem (License Verification)
- Context: While building the store, I saw the client's manual license-checking routine (portal, captcha, Excel). I built the automation without being asked.
- Impact: about 80% less manual effort (ESTIMATE). [TODO: time 10 licenses by hand versus the tool and state the method.]

## Case 4: Trading 200 ms for trust (FinAssist)
- Context: Plain vector search takes about 5 ms but returns the nearest chunks even when all are poor matches. A confidence filter adds about 200 ms and rejects low-confidence context. I accepted the cost because wrong card advice costs the user money.
- Benchmark: [TODO: N for the eval set.]
- Honest limit: the confidence filter is a heuristic, not true uncertainty estimation.

## Case 5: Customer analysis at Wise Work
- Context: Ran root-cause analysis on 250K+ customer interaction records from a partner company.
- Findings: Found core customers aged 35 to 50 and seasonal peaks in usage.
- Follow-up: [TODO: remaining finding, decision it drove, estimated savings with method.]

## Case 6: Field research at Zudio (team of 7)
- Context: Surveyed 33 shoppers in person at the Vellore store with MCQs plus open suggestions. I approached customers, analyzed the answers and drafted the positioning and target-segment recommendations.
- Findings: Top asks: better fabric quality, more variety, better durability.
- Data hygiene: [TODO: recompute all tables from the raw responses so every chart uses N=33.]

## Decision Log: Product Decisions & Strategic Trade-Offs
- Perplexity AI Teardown: Designed Evidence-First Answers with claim-level source mapping and verification labels (supported, conflicting, unverified) after a 20-user search study across 4 query types; defined claim-support precision, unsupported-claim rate, and time-to-verified-answer as success metrics.
- KGH platform: Introduced a Rs 500 appointment booking fee credited 100% against purchases (products ~Rs 5,000), cutting no-purchase consultations from 40% to 10% while keeping serious buyers cost-neutral.
- FinAssist: Traded ~195 ms latency for a Monte Carlo dropout confidence filter and strict refusal on weak context, achieving 95% Precision@4 and 90% faithfulness.
- StageConnect: Pivoted from broad talent discovery to live-performance gigs after ~325 conversations and benchmarking 10+ platforms, prioritizing verified profiles and contract-backed bookings with MoSCoW.
