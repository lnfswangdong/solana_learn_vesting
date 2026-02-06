<div align="center">

# 🔐 Solana Token Vesting Program

[![Solana](https://img.shields.io/badge/Solana-1.18-blueviolet?logo=solana)](https://solana.com/)
[![Anchor](https://img.shields.io/badge/Anchor-0.30.1-blue)](https://www.anchor-lang.com/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A decentralized token vesting smart contract on Solana blockchain, enabling companies to manage employee token vesting schedules with cliff periods and linear vesting.

[Features](#-features) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [Usage](#-usage) • [Testing](#-testing)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🏢 **Company Vesting Accounts** | Create vesting accounts linked to any SPL token |
| 👥 **Employee Management** | Set up individual vesting schedules per employee |
| ⏰ **Cliff Period** | Configure cliff time before tokens start vesting |
| 📈 **Linear Vesting** | Tokens vest linearly between start and end time |
| 💰 **Claim Tokens** | Employees claim vested tokens anytime after cliff |
| 🔒 **On-chain Security** | All rules enforced by Solana smart contract |

## 🚀 Quick Start

### Prerequisites

| Tool | Version | Installation |
|------|---------|--------------|
| Node.js | v18+ | [nodejs.org](https://nodejs.org/) |
| Rust | Latest | [rustup.rs](https://rustup.rs/) |
| Solana CLI | v1.18+ | [docs.solana.com](https://docs.solana.com/cli/install-solana-cli-tools) |
| Anchor | v0.30.1 | [anchor-lang.com](https://www.anchor-lang.com/docs/installation) |
| pnpm | Latest | `npm install -g pnpm` |

### Installation

```bash
# Clone the repository
git clone https://github.com/lnfswangdong/solana_learn_vesting.git
cd solana_learn_vesting

# Install dependencies
pnpm install

# Build the Anchor program
pnpm anchor build

# Sync program keys
pnpm anchor keys sync
```

## 🏗 Architecture

```
solana_learn_vesting/
├── 📁 anchor/                    # Solana Program
│   ├── 📁 programs/counter/src/
│   │   └── 📄 lib.rs            # Main program logic
│   ├── 📁 tests/
│   │   └── 📄 bankrun.spec.ts   # Bankrun tests
│   ├── 📁 target/
│   │   ├── 📁 idl/              # Generated IDL
│   │   └── 📁 types/            # TypeScript types
│   └── 📄 Anchor.toml           # Anchor config
├── 📁 src/                       # Next.js Frontend
│   ├── 📁 app/                  # App router
│   └── 📁 components/
│       └── 📁 vesting/          # Vesting components
└── 📄 package.json
```

### Program Accounts

```
┌─────────────────────────────────────────────────────────────┐
│                     VestingAccount (PDA)                     │
├─────────────────────────────────────────────────────────────┤
│  owner: Pubkey          │ Company wallet                    │
│  mint: Pubkey           │ SPL Token mint                    │
│  treasury_token_account │ PDA holding vested tokens         │
│  company_name: String   │ Company identifier                │
│  treasury_bump: u8      │ Treasury PDA bump                 │
│  bump: u8               │ Account PDA bump                  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ has many
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    EmployeeAccount (PDA)                     │
├─────────────────────────────────────────────────────────────┤
│  beneficiary: Pubkey    │ Employee wallet                   │
│  start_time: i64        │ Vesting start timestamp           │
│  end_time: i64          │ Vesting end timestamp             │
│  cliff_time: i64        │ Cliff period end                  │
│  total_amount: i64      │ Total tokens to vest              │
│  total_withdrawn: i64   │ Already claimed tokens            │
│  vesting_account: Pubkey│ Parent vesting account            │
│  bump: u8               │ Account PDA bump                  │
└─────────────────────────────────────────────────────────────┘
```

### Vesting Timeline

```
        cliff_time              now                 end_time
            │                    │                      │
────────────┼────────────────────┼──────────────────────┼──────▶ time
start_time  │                    │                      │
    │       │◄── No tokens ──►│◄── Linear vesting ──►│
    │       │    claimable       │    tokens available  │
    ▼       ▼                    ▼                      ▼
    
    ╔═══════╦════════════════════╦═══════════════════════╗
    ║ CLIFF ║    VESTING PERIOD  ║    FULLY VESTED       ║
    ╚═══════╩════════════════════╩═══════════════════════╝
```

## 📋 Program Instructions

| Instruction | Description | Accounts |
|-------------|-------------|----------|
| `create_vesting_account` | Initialize company vesting | signer, mint, vesting_account, treasury |
| `create_employee_vesting` | Create employee schedule | owner, beneficiary, vesting_account, employee_account |
| `claim_tokens` | Claim vested tokens | beneficiary, employee_account, vesting_account, treasury, employee_token_account |

## 💻 Usage

### Start Local Development

```bash
# Terminal 1: Start local validator
solana-test-validator

# Terminal 2: Deploy program
pnpm anchor deploy

# Terminal 3: Start frontend
pnpm dev
```

Access the app at **http://localhost:3000/counter**

### Create a Vesting Account

1. Connect your wallet (Phantom, Solflare, etc.)
2. Enter company name
3. Enter SPL token mint address
4. Click "Create New Vesting Account"

### Add Employee Vesting

1. Find your company's vesting card
2. Enter vesting parameters:
   - **Start Time**: Unix timestamp when vesting begins
   - **End Time**: Unix timestamp when fully vested
   - **Cliff Time**: Unix timestamp after which claims are allowed
   - **Total Amount**: Total tokens to vest (in base units)
3. Click "Create Employee Vesting Account"

## 🧪 Testing

### Run Bankrun Tests (Fast)

```bash
pnpm anchor test --skip-local-validator
```

### Run with Local Validator

```bash
# Start validator
solana-test-validator

# Run tests
pnpm anchor test
```

### Test Coverage

| Test | Status |
|------|--------|
| Create vesting account | ✅ |
| Create employee vesting | ✅ |
| Claim tokens after cliff | ✅ |
| Reject claim before cliff | ✅ |

## 🛠 Tech Stack

<table>
<tr>
<td align="center" width="96">
<img src="https://raw.githubusercontent.com/AnchorLang/anchor/master/docs/static/logo/anchor-logo.png" width="48" height="48" alt="Anchor" />
<br>Anchor
</td>
<td align="center" width="96">
<img src="https://avatars.githubusercontent.com/u/35608259?s=200&v=4" width="48" height="48" alt="Solana" />
<br>Solana
</td>
<td align="center" width="96">
<img src="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_light_background.png" width="48" height="48" alt="Next.js" />
<br>Next.js
</td>
<td align="center" width="96">
<img src="https://raw.githubusercontent.com/remojansen/logo.ts/master/ts.png" width="48" height="48" alt="TypeScript" />
<br>TypeScript
</td>
<td align="center" width="96">
<img src="https://www.rust-lang.org/logos/rust-logo-512x512.png" width="48" height="48" alt="Rust" />
<br>Rust
</td>
</tr>
</table>

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**[⬆ Back to Top](#-solana-token-vesting-program)**

Made with ❤️ for the Solana ecosystem

</div>
