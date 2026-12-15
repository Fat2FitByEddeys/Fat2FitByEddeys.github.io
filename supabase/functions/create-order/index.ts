import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const PACKAGES: Record<string, { label: string; base: number; finalPrice?: number; durationDays?: number; type?: string; isFullPayment?: boolean }> = {
  /* ========================================================================
   * [COMMENTED OUT PER CLIENT REQUEST] FAT2FIT HOSTEL — FOUR SHARING (30 DAYS ONLY)
   * Brochure Price (Incl. 18% GST): ₹48,000 | Base (Excl. GST): ₹40,678
   * 100% Full Payment in Advance: ₹48,000 (No 15-day option)
   *
   * hostel4: { label: "Fat2Fit Hostel — Four Sharing (30 Days)", base: 40678, finalPrice: 48000, durationDays: 30, type: "camp", isFullPayment: true },
   * ======================================================================== */

  /* ========================================================================
   * [COMMENTED OUT PER CLIENT REQUEST] HOSTEL PRIVATE, HOSTEL 15D, RESORT & OLD COZY VILLA
   * Disabled on backend until re-enabled.
   *
   * hostel1: { label: "Fat2Fit Hostel — Private Room (30 Days)", base: 90000, durationDays: 30, type: "camp" },
   * villacozy: { label: "Fat2Fit Villa — Cozy Private Room (30 Days)", base: 121000, durationDays: 30, type: "camp" },
   * resortsingle: { label: "Fat2Fit Resort — Individual Resort Cottage (30 Days)", base: 235000, durationDays: 30, type: "camp" },
   * hostel15d_shared: { label: "Fat2Fit Hostel — Double Sharing Room (15 Days)", base: 35000, durationDays: 15, type: "camp", isFullPayment: true },
   * hostel15d_private: { label: "Fat2Fit Hostel — Single Private Room (15 Days)", base: 45000, durationDays: 15, type: "camp", isFullPayment: true },
   * hostel15d: { label: "Fat2Fit Hostel — Double Sharing Room (15 Days)", base: 35000, durationDays: 15, type: "camp", isFullPayment: true },
   * villa15d_cozy: { label: "Fat2Fit Villa — Cozy Private Room (15 Days)", base: 60500, durationDays: 15, type: "camp", isFullPayment: true },
   * resort15d: { label: "Fat2Fit Resort — Individual Resort Cottage (15 Days)", base: 117500, durationDays: 15, type: "camp", isFullPayment: true },
   * ======================================================================== */

  // ------------------------------------------------------------------------
  // [NEW/UPDATED] BOOTCAMP PRICING PLANS — VILLA DOUBLE SHARING (INCL. 18% GST)
  // 30-Day: Base ₹67,797 + 18% GST = ₹80,000 (50% Advance: ₹40,000)
  // 15-Day: Base ₹42,373 + 18% GST = ₹50,000 (100% Full Payment)
  // ------------------------------------------------------------------------
  villadouble30d: { label: "Fat2Fit Villa — Double Sharing (30 Days)", base: 67797, finalPrice: 80000, durationDays: 30, type: "camp" },
  villadouble15d: { label: "Fat2Fit Villa — Double Sharing (15 Days)", base: 42373, finalPrice: 50000, durationDays: 15, type: "camp", isFullPayment: true },
  villa15d: { label: "Fat2Fit Villa — Double Sharing (15 Days)", base: 42373, finalPrice: 50000, durationDays: 15, type: "camp", isFullPayment: true }, // Alias

  // ------------------------------------------------------------------------
  // [NEW/UPDATED] BOOTCAMP PRICING PLANS — VILLA SINGLE ACCOMMODATION / SINGLE PREMIUM (INCL. 18% GST)
  // 30-Day: Base ₹1,01,695 + 18% GST = ₹1,20,000 (50% Advance: ₹60,000)
  // 15-Day: Base ₹59,322  + 18% GST = ₹70,000   (100% Full Payment)
  // ------------------------------------------------------------------------
  villapremium: { label: "Fat2Fit Villa — Single Premium (30 Days)", base: 101695, finalPrice: 120000, durationDays: 30, type: "camp" },
  villa15d_premium: { label: "Fat2Fit Villa — Single Premium (15 Days)", base: 59322, finalPrice: 70000, durationDays: 15, type: "camp", isFullPayment: true },

  // 1-on-1 Add-On with Founder
  founderPt: { label: "Personal Training with Founder (1-on-1)", base: 80000, durationDays: 30, type: "addon" },
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { packageKey, gstin, customerName, customerEmail, customerPhone } = await req.json();

    if (!packageKey || !PACKAGES[packageKey]) {
      throw new Error(`Invalid package selected: ${packageKey}`);
    }

    const cleanGstin = typeof gstin === 'string' ? gstin.trim().toUpperCase().replace(/\s+/g, '') : '';
    if (cleanGstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(cleanGstin)) {
      throw new Error('Invalid Customer GSTIN format. Expected 15-character alphanumeric GSTIN.');
    }

    const pkg = PACKAGES[packageKey];
    let advance = pkg.base;

    if (pkg.durationDays === 15 || pkg.isFullPayment) {
      // 15-Day Villa Camp & 30-Day Hostel Camp: 100% Full Payment of exact GST-inclusive finalPrice
      const total = pkg.finalPrice ? pkg.finalPrice : Math.round(pkg.base * 1.18);
      advance = total;
    } else {
      // 30-Day Villa Camp: 50% advance on GST-inclusive finalPrice, remaining 50% on arrival
      const total = pkg.finalPrice ? pkg.finalPrice : Math.round(pkg.base * 1.18);
      advance = Math.round(total / 2);
    }

    // Razorpay amount is in subunits (paise)
    const amountInPaise = advance * 100;

    const key_id = Deno.env.get('RAZORPAY_KEY_ID');
    const key_secret = Deno.env.get('RAZORPAY_KEY_SECRET');

    if (!key_id || !key_secret) {
      throw new Error('Razorpay keys are not configured in backend');
    }

    // Attach package & optional Customer GSTIN to Razorpay Order notes so it reflects in the transaction record
    const orderNotes: Record<string, string> = {
      package_key: String(packageKey).slice(0, 60),
      package_label: pkg.label.slice(0, 120),
    };
    if (cleanGstin) {
      orderNotes.customer_gstin = cleanGstin;
    }
    if (customerName) orderNotes.customer_name = String(customerName).trim().slice(0, 120);
    if (customerEmail) orderNotes.customer_email = String(customerEmail).trim().slice(0, 120);
    if (customerPhone) orderNotes.customer_phone = String(customerPhone).trim().slice(0, 40);

    // Call Razorpay API to create an order
    const orderResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + btoa(`${key_id}:${key_secret}`),
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt: `receipt_${Date.now()}`,
        notes: orderNotes,
      }),
    });

    const orderData = await orderResponse.json();

    if (!orderResponse.ok) {
      console.error("Razorpay Order Error:", orderData);
      throw new Error(orderData?.error?.description || 'Failed to create Razorpay order');
    }

    return new Response(
      JSON.stringify({ order_id: orderData.id, amount: orderData.amount, gstin: cleanGstin }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
