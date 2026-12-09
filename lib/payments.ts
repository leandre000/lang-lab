export type Currency = "RWF" | "USD";

export interface PledgeIntent {
  fundTarget: "cohort" | "companion" | "model" | "laptop";
  name: string;
  email: string;
  amount: number;
  currency: Currency;
  message?: string;
}

export interface PaymentCheckoutResult {
  mode: "pledge_recorded" | "redirect";
  reference: string;
  redirectUrl?: string;
}

/**
 * Payments adapter interface so Flutterwave (MTN MoMo / Card) can be plugged in
 * later without changing form or database flows.
 */
export interface PaymentsAdapter {
  createIntent(intent: PledgeIntent): Promise<PaymentCheckoutResult>;
}

export const pledgePaymentsAdapter: PaymentsAdapter = {
  async createIntent(intent) {
    const reference = `RCIL-${intent.fundTarget.toUpperCase()}-${Date.now()}`;
    return {
      mode: "pledge_recorded",
      reference,
    };
  },
};
