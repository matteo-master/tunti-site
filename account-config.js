/* Tunti account: the public settings of the account system (nothing secret here: the anon key and the Paddle client-side
   token are public by design; every table is protected by Row Level Security). */
window.TUNTI_ACCOUNT = {
  supabaseUrl: "https://tmrzoyhoqdvtpirbralg.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtcnpveWhvcWR2dHBpcmJyYWxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzMTQxOTAsImV4cCI6MjExMDg5MDE5MH0.X4ogY02j8ogEonIEdQQ4O00vAnn0lpke79R7Qhgh5vc",
  paddleEnv: "sandbox",   // "sandbox" for test payments, "live" once Paddle has approved the account
  paddleToken: "test_4b38ebc6fea1d22c393a8bb8dc7",        // Paddle > Developer tools > Authentication > client-side token (test_… or live_…)
  priceBase: "pri_01m81xa4n80nxekrwejy5bc9cm",          // Paddle > Catalog > Tunti Base > price id (pri_…)
  pricePro: "pri_01m81xa4zbxvh1p16qdh952w1c",           // Paddle > Catalog > Tunti Pro > price id (pri_…)
  gumroadBase: "/go/base",   // used while Paddle is not live
  gumroadPro: "/go/pro"
};
