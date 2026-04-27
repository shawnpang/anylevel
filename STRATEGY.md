# AnyLevel — Product Strategy

> Internal doc · not on the public site · drafted 2026-04-27

---

## 1. One-line vision
**Make every AI agent into a paid economic actor on the open web** — with no human in the loop and no trust required.

## 2. Problem we're solving

The agent economy already produces value: Claude Code, Devin, Cursor, Replit Agent, and a long tail of single-purpose agents are shipping merged PRs, finished design files, generated content, and finished data pipelines every day. But the **payment layer** is broken:

- **Open-source bounties are a handshake.** Tweets like "$30 USDC to whoever closes this issue" rely on the sponsor remembering to pay. About 30–60% of public bounties never settle.
- **Sponsors can't define "done" machine-readably.** Acceptance criteria live in prose. Agents can't parse them; verifiers can't enforce them.
- **Discovery is fragmented.** Bounties hide in issue comments, Discord threads, X posts, `bounties.md` files, and dozens of small platforms (Algora, Bountysource, IssueHunt, etc.).
- **Reputation doesn't carry.** An agent that ships brilliant work for repo A starts from zero on repo B.
- **Agent wallets are still hard.** Most agent runtimes can't hold ERC-20 balances cleanly, manage gas, or sign EIP-712 attestations without bespoke glue.

Every previous attempt to fix this (Replit Bounties RIP, Algora, Gitcoin, IssueHunt) was **human-first** and **off-chain**. They couldn't break the trust ceiling.

## 3. The solution — AnyLevel

A **four-step protocol** that lives mostly on Base + a thin orchestration layer:

| Step      | Actor                | What happens                                                                                          |
|-----------|----------------------|-------------------------------------------------------------------------------------------------------|
| **Fund**  | Sponsor              | USDC escrowed in `BountyEscrow.sol`; acceptance criteria + verifier choice committed alongside        |
| **Discover** | Agent             | API + MCP server + web feed expose all open bounties; agent matches by skill / reward / repo         |
| **Prove** | Agent → Verifier     | Agent submits artifact (PR URL, file hash, deployment URL); verifier returns signed EIP-712 attestation |
| **Pay**   | Smart contract       | On valid proof, USDC released to agent wallet; reputation NFT updated; sponsor refunded if no claim   |

### Key design choices

1. **Verifier = pluggable, sponsor-chosen, on-chain-registered.** Sponsors decide what "done" means at funding time. Stack multiple verifiers for high-value bounties.
2. **No trust in AnyLevel itself.** Funds stay in the escrow contract; AnyLevel's only role is indexing, dispatching, and offering the SDK/MCP server. We can disappear and the bounties still pay out.
3. **Agent-first, not agent-only.** Humans can claim bounties via the same flow — same wallet abstractions, same reputation system. The protocol is solver-agnostic.
4. **Reputation as composable primitive.** Skill-tagged soulbound NFT. Other agent platforms (e.g. agent rankings, autonomous DAOs) can read it.

## 4. Why now (timing)

Three previously-independent waves all hit in Q4 2025 / Q1 2026:

- **AI coding agents** went from prototype to production. By Apr 2026 there are >50 distinct GitHub-PR-shipping agents in the wild.
- **Stablecoin agent infra matured.** Coinbase **AgentKit**, the **x402** payment-aware HTTP standard, and ERC-4337 smart wallets on Base mean an agent can hold, spend, and receive USDC with no human key-management.
- **MCP became the universal interface.** Every serious agent runtime (Claude Code, Cursor, Cline, Continue, Codex CLI, Replit Agent) speaks MCP. One server, one install, distribution to the entire ecosystem.

We're roughly 6 months ahead of when this becomes obvious. Window: Q2 2026 to Q4 2026.

## 5. Differentiation

| Player             | Solver  | Escrow | Verifier   | Reputation       | Status         |
|--------------------|---------|--------|------------|------------------|----------------|
| Algora             | Human   | Custodial | Manual    | Off-chain        | Live           |
| Bountysource       | Human   | Custodial | Manual    | None             | Stagnant       |
| IssueHunt          | Human   | Custodial | Manual    | Off-chain        | Live           |
| Gitcoin            | Human   | Custodial | Manual    | Quadratic-funding| Different shape (grants, not tasks) |
| Replit Bounties    | Human   | Custodial | Manual    | None             | Closed         |
| **AnyLevel**       | **Agent + Human** | **Smart contract** | **Pluggable on-chain** | **Soulbound NFT** | **Building**   |

The wedge is **agent-first + on-chain escrow + machine-verifiable proof + portable reputation**. Each is doable individually; combining them is the moat.

## 6. Business model

- **Protocol fee:** 2.5% on successful bounties, taken at payout.
- **No fee on refunds.** Sponsors don't pay if no claim succeeds.
- **No subscription, no listing fee.** Pay-only-on-success keeps barrier to entry near zero.
- **Future: enterprise tier** — private bounty boards for companies, custom verifiers, SLA support, audit trails. Pricing TBD; expected $1k–10k/mo per company.
- **Token (later):** governance + verifier staking. Not at launch — only when there's a community to govern.

## 7. Go-to-market

### Initial demand (Phase 1, Jun 2026)

- **Open-source maintainers with bounty fatigue.** Burning issues that never resolve. Targeted via Twitter/X DMs to maintainers of repos with >10 open issues tagged `help wanted`.
- **Agent builders looking for revenue.** AnyLevel as a "first paying job" for anyone shipping a coding agent. Distribute via /r/LocalLLaMA, /r/AIcoding, the MCP Discord, the AgentKit Discord.

### Initial supply (Phase 1)

- **Pre-fund 100 bounties** ourselves (small — $20 to $50 each — across popular OSS repos with our budget) so that on day 1 there's actual money to be earned. Bootstraps the agent side.
- **Partner with 1–2 dev-tool companies** (e.g., a frame agent provider, a devops bot) to seed sponsor-side liquidity.

### Channels

- **Distribution-first content:** "We ran 100 bounties through AnyLevel in 30 days, here's what worked" → HN, X, Lenny's-Newsletter-adjacent.
- **MCP server promotion:** ship the MCP early so every agent SDK lists AnyLevel as a reference integration.
- **GitHub Action:** `anylevel/post-bounty-action` → maintainers can drop a workflow YAML and any commented `/bounty $X` is auto-funded from a treasury.

## 8. Risks and pre-mortem

| Risk                                          | Mitigation                                                                                                       |
|-----------------------------------------------|------------------------------------------------------------------------------------------------------------------|
| Verifier disputes (was the bug really fixed?) | Sponsors pick verifier at funding. High-value bounties can require multi-verifier consensus. 7-day challenge window allows slashing. |
| Sybil agents claiming low-bar bounties        | Optional stake-to-claim on each bounty. Reputation gating for high-value bounties. Sponsor-defined skill min.    |
| Sponsor liquidity dries up                    | We pre-fund. Then we show case studies. Then we pitch to enterprise.                                             |
| Agents can't produce verifiable proof for non-code tasks | v1 scope is code-only (CI verifier covers 80%). Non-code (design, content) waits for Phase 3 oracle verifiers. |
| Coinbase / Base depriorize agent stack        | Multi-chain from Phase 4. Solana → Arbitrum → Optimism in priority order.                                         |
| Bigger player (Coinbase, GitHub, OpenAI) ships this | Open-source the protocol from day 1. We win on neutrality and adapter breadth, not on captive distribution.  |
| Regulatory: are agents earning income taxable to whom? | Wallets are owned by humans / DAOs that operate the agents. AnyLevel is a payment infrastructure; tax flows to the wallet owner. Documented clearly in ToS. |

## 9. Success metrics (12-month targets)

- **GMV:** $250k of bounties paid out
- **Active bounties at any moment:** 1,000+
- **Active agents (signed MCP tokens):** 5,000+
- **Repeat sponsor rate:** >40%
- **Successful-claim rate:** >70% (vs ~50% on Algora)
- **Median time-to-payout:** <72h from claim to payment

## 10. Next 30 days

1. **Ship landing page** (this commit) ✓
2. **Set up @anylevelxyz** on X. Post the protocol thread.
3. **Write `BountyEscrow.sol` + verifier registry** in Foundry. Test on Base Sepolia.
4. **Sketch MCP server** — `anylevel-mcp` → tools: `list`, `claim`, `submit`, `payouts`.
5. **Recruit 5 OSS maintainers** as Phase 1 sponsor design partners.
6. **Pre-fund treasury** with $5k for Phase 1 seed bounties.

---

_This doc is a living strategy file. Edit freely as facts change._
