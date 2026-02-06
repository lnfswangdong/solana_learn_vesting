declare module "spl-token-bankrun" {
  import { Keypair, PublicKey } from "@solana/web3.js";
  import { BanksClient } from "solana-bankrun";

  export function createMint(
    banksClient: BanksClient,
    payer: Keypair,
    mintAuthority: PublicKey,
    freezeAuthority: PublicKey | null,
    decimals: number,
    keypair?: Keypair,
    programId?: PublicKey
  ): Promise<PublicKey>;

  export function createAccount(
    banksClient: BanksClient,
    payer: Keypair,
    mint: PublicKey,
    owner: PublicKey,
    keypair?: Keypair,
    programId?: PublicKey
  ): Promise<PublicKey>;

  export function createAssociatedTokenAccount(
    banksClient: BanksClient,
    payer: Keypair,
    mint: PublicKey,
    owner: PublicKey,
    programId?: PublicKey,
    associatedTokenProgramId?: PublicKey
  ): Promise<PublicKey>;

  export function mintTo(
    banksClient: BanksClient,
    payer: Keypair,
    mint: PublicKey,
    destination: PublicKey,
    authority: Keypair | PublicKey,
    amount: number | bigint,
    programId?: PublicKey
  ): Promise<void>;

  export function transfer(
    banksClient: BanksClient,
    payer: Keypair,
    source: PublicKey,
    destination: PublicKey,
    owner: Keypair | PublicKey,
    amount: number | bigint,
    programId?: PublicKey
  ): Promise<void>;
}
