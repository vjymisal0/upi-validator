import { UpiHandleInfo } from "./types";

/**
 * Known bank and app handles, in lowercase without the leading '@'.
 *
 * Includes every handle on NPCI's published lists of live apps as of 2026-12-30.
 * The other handles here are older or could not be confirmed on those lists.
 */
export const NPCI_HANDLES_LIST: readonly UpiHandleInfo[] = [
  // ----------------------------------------------------
  // Popular Payment Apps & PSPs
  // ----------------------------------------------------
  { handle: "okhdfcbank", provider: "Google Pay", bank: "HDFC Bank", category: "app" },
  { handle: "okaxis", provider: "Google Pay", bank: "Axis Bank", category: "app" },
  { handle: "okicici", provider: "Google Pay", bank: "ICICI Bank", category: "app" },
  { handle: "oksbi", provider: "Google Pay", bank: "State Bank of India", category: "app" },
  { handle: "okbizaxis", provider: "Google Pay for Business", bank: "Axis Bank", category: "app" },

  { handle: "ybl", provider: "PhonePe", bank: "YES Bank", category: "app" },
  { handle: "ibl", provider: "PhonePe", bank: "ICICI Bank", category: "app" },
  { handle: "axl", provider: "PhonePe", bank: "Axis Bank", category: "app" },

  { handle: "paytm", provider: "Paytm", bank: "YES Bank", category: "app" },
  { handle: "ptsbi", provider: "Paytm", bank: "State Bank of India", category: "app" },
  { handle: "pthdfc", provider: "Paytm", bank: "HDFC Bank", category: "app" },
  { handle: "ptaxis", provider: "Paytm", bank: "Axis Bank", category: "app" },
  { handle: "pticici", provider: "Paytm", bank: "ICICI Bank", category: "app" },

  { handle: "upi", provider: "BHIM UPI", bank: "NPCI", category: "app" },
  { handle: "bhim", provider: "BHIM UPI", bank: "NPCI", category: "app" },

  { handle: "apl", provider: "Amazon Pay", bank: "Axis Bank", category: "app" },
  { handle: "rapl", provider: "Amazon Pay", bank: "RBL Bank", category: "app" },

  { handle: "waaxis", provider: "WhatsApp Pay", bank: "Axis Bank", category: "app" },
  { handle: "wahdfcbank", provider: "WhatsApp Pay", bank: "HDFC Bank", category: "app" },
  { handle: "waicici", provider: "WhatsApp Pay", bank: "ICICI Bank", category: "app" },
  { handle: "wasbi", provider: "WhatsApp Pay", bank: "State Bank of India", category: "app" },

  { handle: "ckers", provider: "CRED", bank: "IDFC FIRST Bank", category: "fintech" },
  { handle: "cbaxis", provider: "CRED", bank: "Axis Bank", category: "fintech" },
  { handle: "cbsbi", provider: "CRED", bank: "State Bank of India", category: "fintech" },
  { handle: "cbicici", provider: "CRED", bank: "ICICI Bank", category: "fintech" },
  { handle: "cbhdfc", provider: "CRED", bank: "HDFC Bank", category: "fintech" },

  { handle: "ikwik", provider: "MobiKwik", bank: "HDFC Bank", category: "fintech" },
  { handle: "mbk", provider: "MobiKwik", category: "fintech" },
  { handle: "slice", provider: "Slice", bank: "North East Small Finance Bank", category: "fintech" },
  { handle: "jupiteraxis", provider: "Jupiter Money", bank: "Axis Bank", category: "fintech" },
  { handle: "freecharge", provider: "Freecharge", bank: "Axis Bank", category: "fintech" },
  { handle: "navi", provider: "Navi", bank: "Karnataka Bank", category: "fintech" },
  { handle: "postpe", provider: "BharatPe / postpe", bank: "YES Bank", category: "fintech" },
  { handle: "bharatpe", provider: "BharatPe", bank: "YES Bank", category: "fintech" },
  { handle: "fam", provider: "FamApp by Trio", category: "fintech" },
  { handle: "super", provider: "super.money", bank: "Utkarsh Small Finance Bank", category: "fintech" },
  { handle: "groww", provider: "Groww", bank: "YES Bank", category: "fintech" },
  { handle: "zerodha", provider: "Zerodha", category: "fintech" },
  { handle: "coindcx", provider: "CoinDCX", category: "fintech" },
  { handle: "cheq", provider: "Cheq", category: "fintech" },
  { handle: "kiwi", provider: "Kiwi", bank: "Axis Bank", category: "fintech" },
  { handle: "pop", provider: "POP Club", bank: "YES Bank", category: "fintech" },
  { handle: "uni", provider: "Uni Cards", bank: "YES Bank", category: "fintech" },
  { handle: "twid", provider: "Twid Pay", bank: "YES Bank", category: "fintech" },
  { handle: "tataneu", provider: "Tata Neu", bank: "HDFC Bank", category: "fintech" },
  { handle: "abfspay", provider: "Bajaj Finserv", bank: "Axis Bank", category: "fintech" },
  { handle: "bpay", provider: "Bajaj Pay", bank: "RBL Bank", category: "fintech" },
  { handle: "bajaj", provider: "Bajaj Pay", bank: "RBL Bank", category: "fintech" },
  { handle: "mi", provider: "Mi Pay", bank: "ICICI Bank", category: "fintech" },
  { handle: "realme", provider: "Realme PaySa", category: "fintech" },
  { handle: "samsung", provider: "Samsung Pay", bank: "Axis Bank", category: "fintech" },
  { handle: "timepay", provider: "TimePay", category: "fintech" },

  // ----------------------------------------------------
  // Payments Banks
  // ----------------------------------------------------
  { handle: "airtel", provider: "Airtel Payments Bank", bank: "Airtel Payments Bank", category: "payments-bank" },
  { handle: "myairtel", provider: "Airtel Payments Bank", bank: "Airtel Payments Bank", category: "payments-bank" },
  { handle: "ippb", provider: "India Post Payments Bank", bank: "India Post Payments Bank", category: "payments-bank" },
  { handle: "postbank", provider: "India Post Payments Bank", bank: "India Post Payments Bank", category: "payments-bank" },
  { handle: "jio", provider: "Jio Payments Bank", bank: "Jio Payments Bank", category: "payments-bank" },
  { handle: "fino", provider: "Fino Payments Bank", bank: "Fino Payments Bank", category: "payments-bank" },
  { handle: "finobank", provider: "Fino Payments Bank", bank: "Fino Payments Bank", category: "payments-bank" },
  { handle: "nsdl", provider: "NSDL Payments Bank", bank: "NSDL Payments Bank", category: "payments-bank" },

  // ----------------------------------------------------
  // Public Sector Banks
  // ----------------------------------------------------
  { handle: "sbi", provider: "State Bank of India", bank: "State Bank of India", category: "bank" },
  { handle: "statebankofindia", provider: "State Bank of India", bank: "State Bank of India", category: "bank" },
  { handle: "pnb", provider: "Punjab National Bank", bank: "Punjab National Bank", category: "bank" },
  { handle: "bob", provider: "Bank of Baroda", bank: "Bank of Baroda", category: "bank" },
  { handle: "barodampay", provider: "Bank of Baroda", bank: "Bank of Baroda", category: "bank" },
  { handle: "barodapay", provider: "Bank of Baroda", bank: "Bank of Baroda", category: "bank" },
  { handle: "canbank", provider: "Canara Bank", bank: "Canara Bank", category: "bank" },
  { handle: "cnrb", provider: "Canara Bank", bank: "Canara Bank", category: "bank" },
  { handle: "uboi", provider: "Union Bank of India", bank: "Union Bank of India", category: "bank" },
  { handle: "unionbank", provider: "Union Bank of India", bank: "Union Bank of India", category: "bank" },
  { handle: "unionbankofindia", provider: "Union Bank of India", bank: "Union Bank of India", category: "bank" },
  { handle: "boi", provider: "Bank of India", bank: "Bank of India", category: "bank" },
  { handle: "indianbank", provider: "Indian Bank", bank: "Indian Bank", category: "bank" },
  { handle: "indbank", provider: "Indian Bank", bank: "Indian Bank", category: "bank" },
  { handle: "cbi", provider: "Central Bank of India", bank: "Central Bank of India", category: "bank" },
  { handle: "centralbank", provider: "Central Bank of India", bank: "Central Bank of India", category: "bank" },
  { handle: "iob", provider: "Indian Overseas Bank", bank: "Indian Overseas Bank", category: "bank" },
  { handle: "uco", provider: "UCO Bank", bank: "UCO Bank", category: "bank" },
  { handle: "mahb", provider: "Bank of Maharashtra", bank: "Bank of Maharashtra", category: "bank" },
  { handle: "bom", provider: "Bank of Maharashtra", bank: "Bank of Maharashtra", category: "bank" },
  { handle: "psb", provider: "Punjab & Sind Bank", bank: "Punjab & Sind Bank", category: "bank" },
  { handle: "idbi", provider: "IDBI Bank", bank: "IDBI Bank", category: "bank" },
  { handle: "idbibank", provider: "IDBI Bank", bank: "IDBI Bank", category: "bank" },
  { handle: "ibkl", provider: "IDBI Bank", bank: "IDBI Bank", category: "bank" },

  // ----------------------------------------------------
  // Private Sector Banks & Bank Apps
  // ----------------------------------------------------
  { handle: "hdfcbank", provider: "HDFC Bank", bank: "HDFC Bank", category: "bank" },
  { handle: "hdfc", provider: "HDFC Bank", bank: "HDFC Bank", category: "bank" },
  { handle: "payzapp", provider: "HDFC PayZapp", bank: "HDFC Bank", category: "app" },
  { handle: "chillr", provider: "HDFC Chillr", bank: "HDFC Bank", category: "app" },
  { handle: "icici", provider: "ICICI Bank", bank: "ICICI Bank", category: "bank" },
  { handle: "pockets", provider: "ICICI Pockets", bank: "ICICI Bank", category: "app" },
  { handle: "tapicici", provider: "Tata Neu", bank: "ICICI Bank", category: "app" },
  { handle: "axisbank", provider: "Axis Bank", bank: "Axis Bank", category: "bank" },
  { handle: "axis", provider: "Axis Bank", bank: "Axis Bank", category: "bank" },
  { handle: "lime", provider: "Axis Lime", bank: "Axis Bank", category: "app" },
  { handle: "pingpay", provider: "Samsung Pay", bank: "Axis Bank", category: "app" },
  { handle: "kotak", provider: "Kotak Mahindra Bank", bank: "Kotak Mahindra Bank", category: "bank" },
  { handle: "kmbl", provider: "Kotak Mahindra Bank", bank: "Kotak Mahindra Bank", category: "bank" },
  { handle: "kaypay", provider: "Kotak Kaypay", bank: "Kotak Mahindra Bank", category: "app" },
  { handle: "indus", provider: "IndusInd Bank", bank: "IndusInd Bank", category: "bank" },
  { handle: "indusind", provider: "IndusInd Bank", bank: "IndusInd Bank", category: "bank" },
  { handle: "federal", provider: "Federal Bank", bank: "Federal Bank", category: "bank" },
  { handle: "yesbank", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "yesbankltd", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "rbl", provider: "RBL Bank", bank: "RBL Bank", category: "bank" },
  { handle: "idfc", provider: "IDFC FIRST Bank", bank: "IDFC FIRST Bank", category: "bank" },
  { handle: "idfcbank", provider: "IDFC FIRST Bank", bank: "IDFC FIRST Bank", category: "bank" },
  { handle: "idfcfirst", provider: "IDFC FIRST Bank", bank: "IDFC FIRST Bank", category: "bank" },
  { handle: "sc", provider: "Standard Chartered Bank", bank: "Standard Chartered Bank", category: "bank" },
  { handle: "scb", provider: "Standard Chartered Bank", bank: "Standard Chartered Bank", category: "bank" },
  { handle: "hsbc", provider: "HSBC Bank", bank: "HSBC Bank", category: "bank" },
  { handle: "citi", provider: "CitiBank India", bank: "CitiBank", category: "bank" },
  { handle: "citigold", provider: "CitiBank India", bank: "CitiBank", category: "bank" },
  { handle: "sib", provider: "South Indian Bank", bank: "South Indian Bank", category: "bank" },
  { handle: "kvb", provider: "Karur Vysya Bank", bank: "Karur Vysya Bank", category: "bank" },
  { handle: "cub", provider: "City Union Bank", bank: "City Union Bank", category: "bank" },
  { handle: "tmb", provider: "Tamilnad Mercantile Bank", bank: "Tamilnad Mercantile Bank", category: "bank" },
  { handle: "kbl", provider: "Karnataka Bank", bank: "Karnataka Bank", category: "bank" },
  { handle: "karnatakabank", provider: "Karnataka Bank", bank: "Karnataka Bank", category: "bank" },
  { handle: "dlb", provider: "Dhanlaxmi Bank", bank: "Dhanlaxmi Bank", category: "bank" },
  { handle: "bandhan", provider: "Bandhan Bank", bank: "Bandhan Bank", category: "bank" },
  { handle: "dbs", provider: "DBS Bank", bank: "DBS Bank", category: "bank" },
  { handle: "digibank", provider: "DBS Digibank", bank: "DBS Bank", category: "bank" },
  { handle: "db", provider: "Deutsche Bank", bank: "Deutsche Bank", category: "bank" },
  { handle: "barclays", provider: "Barclays Bank", bank: "Barclays Bank", category: "bank" },
  { handle: "bnpparibas", provider: "BNP Paribas", bank: "BNP Paribas", category: "bank" },
  { handle: "sbm", provider: "SBM Bank India", bank: "SBM Bank", category: "bank" },
  { handle: "csb", provider: "CSB Bank", bank: "CSB Bank", category: "bank" },
  { handle: "jandkbank", provider: "Jammu & Kashmir Bank", bank: "Jammu & Kashmir Bank", category: "bank" },
  { handle: "jkbank", provider: "Jammu & Kashmir Bank", bank: "Jammu & Kashmir Bank", category: "bank" },
  { handle: "nainital", provider: "Nainital Bank", bank: "Nainital Bank", category: "bank" },

  // ----------------------------------------------------
  // Small Finance Banks
  // ----------------------------------------------------
  { handle: "aubank", provider: "AU Small Finance Bank", bank: "AU Small Finance Bank", category: "small-finance-bank" },
  { handle: "equitas", provider: "Equitas Small Finance Bank", bank: "Equitas Small Finance Bank", category: "small-finance-bank" },
  { handle: "ujjivan", provider: "Ujjivan Small Finance Bank", bank: "Ujjivan Small Finance Bank", category: "small-finance-bank" },
  { handle: "suryoday", provider: "Suryoday Small Finance Bank", bank: "Suryoday Small Finance Bank", category: "small-finance-bank" },
  { handle: "jana", provider: "Jana Small Finance Bank", bank: "Jana Small Finance Bank", category: "small-finance-bank" },
  { handle: "utkarsh", provider: "Utkarsh Small Finance Bank", bank: "Utkarsh Small Finance Bank", category: "small-finance-bank" },
  { handle: "csfb", provider: "Capital Small Finance Bank", bank: "Capital Small Finance Bank", category: "small-finance-bank" },
  { handle: "esaf", provider: "ESAF Small Finance Bank", bank: "ESAF Small Finance Bank", category: "small-finance-bank" },
  { handle: "fincare", provider: "Fincare Small Finance Bank", bank: "Fincare Small Finance Bank", category: "small-finance-bank" },
  { handle: "shivalik", provider: "Shivalik Small Finance Bank", bank: "Shivalik Small Finance Bank", category: "small-finance-bank" },
  { handle: "unity", provider: "Unity Small Finance Bank", bank: "Unity Small Finance Bank", category: "small-finance-bank" },
  { handle: "nesfb", provider: "North East Small Finance Bank", bank: "North East Small Finance Bank", category: "small-finance-bank" },

  // ----------------------------------------------------
  // Co-operative & State Apex Banks
  // ----------------------------------------------------
  { handle: "saraswatbank", provider: "Saraswat Co-operative Bank", bank: "Saraswat Bank", category: "cooperative-bank" },
  { handle: "cosmos", provider: "Cosmos Co-operative Bank", bank: "Cosmos Bank", category: "cooperative-bank" },
  { handle: "cosmosbank", provider: "Cosmos Co-operative Bank", bank: "Cosmos Bank", category: "cooperative-bank" },
  { handle: "svc", provider: "SVC Co-operative Bank", bank: "SVC Bank", category: "cooperative-bank" },
  { handle: "svcbank", provider: "SVC Co-operative Bank", bank: "SVC Bank", category: "cooperative-bank" },
  { handle: "tjsb", provider: "TJSB Sahakari Bank", bank: "TJSB Bank", category: "cooperative-bank" },
  { handle: "nkgsb", provider: "NKGSB Co-operative Bank", bank: "NKGSB Bank", category: "cooperative-bank" },
  { handle: "shamrao", provider: "Shamrao Vithal Co-operative Bank", bank: "SVC Bank", category: "cooperative-bank" },
  { handle: "abhyudaya", provider: "Abhyudaya Co-operative Bank", bank: "Abhyudaya Bank", category: "cooperative-bank" },
  { handle: "apna", provider: "Apna Sahakari Bank", bank: "Apna Sahakari Bank", category: "cooperative-bank" },
  { handle: "kalupurbank", provider: "Kalupur Commercial Co-op Bank", bank: "Kalupur Bank", category: "cooperative-bank" },
  { handle: "rnsb", provider: "Rajkot Nagarik Sahakari Bank", bank: "RNSB", category: "cooperative-bank" },
  { handle: "spcb", provider: "Surat People's Co-operative Bank", bank: "SPCB", category: "cooperative-bank" },
  { handle: "tbsc", provider: "Thane Bharat Sahakari Bank", bank: "TBSB", category: "cooperative-bank" },
  { handle: "gscb", provider: "Gujarat State Co-operative Bank", bank: "GSCB", category: "cooperative-bank" },
  { handle: "mscb", provider: "Maharashtra State Co-operative Bank", bank: "MSCB", category: "cooperative-bank" },
  { handle: "kscb", provider: "Karnataka State Apex Co-op Bank", bank: "KSCB", category: "cooperative-bank" },
  { handle: "akola", provider: "Akola Urban Co-operative Bank", bank: "Akola Urban Bank", category: "cooperative-bank" },
  { handle: "citizen", provider: "Citizen Credit Co-operative Bank", bank: "Citizen Credit Bank", category: "cooperative-bank" },
  { handle: "janata", provider: "Janata Sahakari Bank", bank: "Janata Sahakari Bank", category: "cooperative-bank" },

  // ----------------------------------------------------
  // Regional Rural Banks (RRBs)
  // ----------------------------------------------------
  { handle: "bggb", provider: "Baroda Gujarat Gramin Bank", bank: "Bank of Baroda", category: "regional-rural-bank" },
  { handle: "kgb", provider: "Kerala Gramin Bank", bank: "Canara Bank", category: "regional-rural-bank" },
  { handle: "kgrb", provider: "Karnataka Gramin Bank", bank: "Canara Bank", category: "regional-rural-bank" },
  { handle: "apgb", provider: "Andhra Pragathi Grameena Bank", bank: "Canara Bank", category: "regional-rural-bank" },
  { handle: "aryavart", provider: "Aryavart Bank", bank: "Bank of India", category: "regional-rural-bank" },
  { handle: "prathama", provider: "Prathama UP Gramin Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "pbgb", provider: "Paschim Banga Gramin Bank", bank: "UCO Bank", category: "regional-rural-bank" },
  { handle: "sgb", provider: "Saurashtra Gramin Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "tgb", provider: "Telangana Grameena Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "agvb", provider: "Assam Gramin Vikash Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "mrb", provider: "Meghalaya Rural Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "mzrb", provider: "Mizoram Rural Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "manipur", provider: "Manipur Rural Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "nrb", provider: "Nagaland Rural Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "apr", provider: "Arunachal Pradesh Rural Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "hpgb", provider: "Himachal Pradesh Gramin Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "jkgb", provider: "J&K Grameen Bank", bank: "J&K Bank", category: "regional-rural-bank" },
  { handle: "pgb", provider: "Punjab Gramin Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "shgb", provider: "Sarva Haryana Gramin Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "rmgb", provider: "Rajasthan Marudhara Gramin Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "brkgb", provider: "Baroda Rajasthan Kshetriya Gramin Bank", bank: "Bank of Baroda", category: "regional-rural-bank" },
  { handle: "mpgb", provider: "Madhya Pradesh Gramin Bank", bank: "Bank of India", category: "regional-rural-bank" },
  { handle: "mgb", provider: "Maharashtra Gramin Bank", bank: "Bank of Maharashtra", category: "regional-rural-bank" },
  { handle: "crgb", provider: "Chhattisgarh Rajya Gramin Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "jrgb", provider: "Jharkhand Rajya Gramin Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "dbgb", provider: "Dakshin Bihar Gramin Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "ubgb", provider: "Uttar Bihar Gramin Bank", bank: "Central Bank of India", category: "regional-rural-bank" },
  { handle: "ogb", provider: "Odisha Gramya Bank", bank: "Indian Overseas Bank", category: "regional-rural-bank" },
  { handle: "ukgb", provider: "Utkal Grameen Bank", bank: "State Bank of India", category: "regional-rural-bank" },
  { handle: "bgvb", provider: "Bangiya Gramin Vikash Bank", bank: "Punjab National Bank", category: "regional-rural-bank" },
  { handle: "vkgb", provider: "Vidharbha Konkan Gramin Bank", bank: "Bank of India", category: "regional-rural-bank" },
  { handle: "cggb", provider: "Chaitanya Godavari Grameena Bank", bank: "Union Bank of India", category: "regional-rural-bank" },
  { handle: "tngb", provider: "Tamil Nadu Grama Bank", bank: "Indian Bank", category: "regional-rural-bank" },

  // ----------------------------------------------------
  // More handles from NPCI's published lists, read on 2026-12-30:
  // https://www.npci.org.in/product/upi/all-members
  // ----------------------------------------------------
  // Third-party apps
  { handle: "abaxis", provider: "Aditya Birla Capital Digital", bank: "Axis Bank", category: "fintech" },
  { handle: "abcdicici", provider: "Aditya Birla Capital Digital", bank: "ICICI Bank", category: "fintech" },
  { handle: "yapl", provider: "Amazon Pay", bank: "YES Bank", category: "app" },
  { handle: "bpunity", provider: "BharatPe", bank: "Unity Small Finance Bank", category: "fintech" },
  { handle: "jarunity", provider: "ChangeJar", bank: "Unity Small Finance Bank", category: "fintech" },
  { handle: "cqaxis", provider: "CheQ", bank: "Axis Bank", category: "fintech" },
  { handle: "axisb", provider: "CRED", bank: "Axis Bank", category: "fintech" },
  { handle: "yescred", provider: "CRED", bank: "YES Bank", category: "fintech" },
  { handle: "yescurie", provider: "Curie Money", bank: "YES Bank", category: "fintech" },
  { handle: "yesfam", provider: "FamApp by Trio", bank: "YES Bank", category: "fintech" },
  { handle: "fvaxis", provider: "Fave", bank: "Axis Bank", category: "fintech" },
  { handle: "fbyes", provider: "Fibe", bank: "YES Bank", category: "fintech" },
  { handle: "fkaxis", provider: "Flipkart UPI", bank: "Axis Bank", category: "app" },
  { handle: "gsaxis", provider: "GoodScore", bank: "Axis Bank", category: "fintech" },
  { handle: "yesg", provider: "Groww", bank: "YES Bank", category: "fintech" },
  { handle: "hfaxis", provider: "Hero FinCorp", bank: "Axis Bank", category: "fintech" },
  { handle: "inhdfc", provider: "INDmoney", bank: "HDFC Bank", category: "fintech" },
  { handle: "jpyes", provider: "JUMPP", bank: "YES Bank", category: "fintech" },
  { handle: "goaxb", provider: "Kiwi", bank: "Axis Bank", category: "fintech" },
  { handle: "kbaxis", provider: "KreditBee", bank: "Axis Bank", category: "fintech" },
  { handle: "kphdfc", provider: "Kredit.Pe", bank: "HDFC Bank", category: "fintech" },
  { handle: "mbkns", provider: "MobiKwik", bank: "NSDL Payments Bank", category: "fintech" },
  { handle: "mvhdfc", provider: "Money View", bank: "HDFC Bank", category: "fintech" },
  { handle: "mlyes", provider: "Multipl", bank: "YES Bank", category: "fintech" },
  { handle: "naviaxis", provider: "Navi", bank: "Axis Bank", category: "fintech" },
  { handle: "nyes", provider: "Navi", bank: "YES Bank", category: "fintech" },
  { handle: "nvdcb", provider: "Novio", bank: "DCB Bank", category: "fintech" },
  { handle: "ltyes", provider: "Light", bank: "YES Bank", category: "fintech" },
  { handle: "lxaxis", provider: "Lxme UPI", bank: "Axis Bank", category: "fintech" },
  { handle: "oneyes", provider: "OneCard", bank: "YES Bank", category: "fintech" },
  { handle: "ptyes", provider: "Paytm", bank: "YES Bank", category: "app" },
  { handle: "yespop", provider: "POP UPI", bank: "YES Bank", category: "fintech" },
  { handle: "rpaxis", provider: "Rediff", bank: "Axis Bank", category: "fintech" },
  { handle: "rfunity", provider: "Refyne", bank: "Unity Small Finance Bank", category: "fintech" },
  { handle: "seyes", provider: "SalarySe", bank: "YES Bank", category: "fintech" },
  { handle: "pnyes", provider: "Saathi - PayNearby", bank: "YES Bank", category: "fintech" },
  { handle: "tlaxis", provider: "Scapia", bank: "Axis Bank", category: "fintech" },
  { handle: "spyes", provider: "ShePays", bank: "YES Bank", category: "fintech" },
  { handle: "shriramhdfcbank", provider: "Shriram One", bank: "HDFC Bank", category: "fintech" },
  { handle: "smyes", provider: "Snapmint", bank: "YES Bank", category: "fintech" },
  { handle: "sfunity", provider: "Stashfin", bank: "Unity Small Finance Bank", category: "fintech" },
  { handle: "superyes", provider: "super.money", bank: "YES Bank", category: "fintech" },
  { handle: "tnaxis", provider: "Tata Neu", bank: "Axis Bank", category: "fintech" },
  { handle: "timecosmos", provider: "TimePay", bank: "Cosmos Bank", category: "fintech" },
  { handle: "rmrbl", provider: "Zagg money", bank: "RBL Bank", category: "fintech" },
  { handle: "ztrbl", provider: "ZET", bank: "RBL Bank", category: "fintech" },

  // Wallets
  { handle: "idfcpay", provider: "IDFC FIRST Bank", bank: "IDFC FIRST Bank", category: "bank" },
  { handle: "amazonpay", provider: "Amazon Pay", category: "app" },
  { handle: "spicepay", provider: "BHIM SpicePay", category: "fintech" },
  { handle: "omni", provider: "OmniCard", category: "fintech" },
  { handle: "dhani", provider: "Dhani", category: "fintech" },
  { handle: "bpaywallet", provider: "Bajaj Finserv", category: "fintech" },
  { handle: "trans", provider: "CheQ", category: "fintech" },
  { handle: "pinelabs", provider: "PlusPay by Pine Labs", category: "fintech" },
  { handle: "digikhata", provider: "Digikhata", category: "fintech" },
  { handle: "liv", provider: "QuikWallet", category: "fintech" },
  { handle: "imoney", provider: "iMoney Pay", bank: "ICICI Bank", category: "fintech" },
  { handle: "zokudo", provider: "Zokudo", category: "fintech" },
  { handle: "paymoni", provider: "Unimoni India", category: "fintech" },
  { handle: "nye", provider: "NYE by RapiPay", category: "fintech" },
  { handle: "payu", provider: "Citrus Wallet by PayU", category: "fintech" },
  { handle: "ebixcash", provider: "EbixCash UPI", category: "fintech" },
  { handle: "tbl", provider: "True Balance", category: "fintech" },
  { handle: "paulpay", provider: "Paul Pay", category: "fintech" },
  { handle: "obopay", provider: "Cashbook by Obopay", category: "fintech" },
  { handle: "phonepe", provider: "PhonePe", category: "app" },
  { handle: "mufin", provider: "Mufinpay", category: "fintech" },
  { handle: "topay", provider: "Topay", category: "fintech" },
  { handle: "payworld", provider: "Payworld", category: "fintech" },
  { handle: "tapay", provider: "TA one", category: "fintech" },
  { handle: "cred", provider: "CRED", category: "fintech" },
  { handle: "jupiter", provider: "Jupiter Money", category: "fintech" },
  { handle: "revolut", provider: "Revolut India", category: "fintech" },
  { handle: "makash", provider: "Makash Digital Wallet", category: "fintech" },
  { handle: "thecardco", provider: "The Card Company", category: "fintech" },
  { handle: "mswipe", provider: "CTRLPay by Mswipe", category: "fintech" },
  { handle: "yourisg", provider: "Consumer Choice Payments", category: "fintech" },
  { handle: "enkash", provider: "EnKash", category: "fintech" },
  { handle: "payx", provider: "Pay10 India", category: "fintech" },
  { handle: "abcd", provider: "Aditya Birla Capital Digital", category: "fintech" },

  // Banks' own apps
  { handle: "csbpay", provider: "CSB Bank", bank: "CSB Bank", category: "bank" },
  { handle: "cbin", provider: "Central Bank of India", bank: "Central Bank of India", category: "bank" },
  { handle: "dnsbank", provider: "DNS Bank", bank: "DNS Bank", category: "cooperative-bank" },
  { handle: "dbag", provider: "Deutsche Bank", bank: "Deutsche Bank", category: "bank" },
  { handle: "purz", provider: "Equitas Small Finance Bank", bank: "Equitas Small Finance Bank", category: "small-finance-bank" },
  { handle: "fbl", provider: "Federal Bank", bank: "Federal Bank", category: "bank" },
  { handle: "finopay", provider: "Fino Payments Bank", bank: "Fino Payments Bank", category: "payments-bank" },
  { handle: "pz", provider: "HDFC PayZapp", bank: "HDFC Bank", category: "app" },
  { handle: "pzw", provider: "HDFC PayZapp", bank: "HDFC Bank", category: "app" },
  { handle: "pzh", provider: "HDFC PayZapp", bank: "HDFC Bank", category: "app" },
  { handle: "hsbcbank", provider: "HSBC Bank", bank: "HSBC Bank", category: "bank" },
  { handle: "imobile", provider: "ICICI Bank", bank: "ICICI Bank", category: "bank" },
  { handle: "compicici", provider: "ICICI Bank", bank: "ICICI Bank", category: "bank" },
  { handle: "prepaidicici", provider: "ICICI Bank", bank: "ICICI Bank", category: "bank" },
  { handle: "hpy", provider: "ICICI Bank", bank: "ICICI Bank", category: "bank" },
  { handle: "dakpay", provider: "India Post Payments Bank", bank: "India Post Payments Bank", category: "payments-bank" },
  { handle: "indianbk", provider: "Indian Bank", bank: "Indian Bank", category: "bank" },
  { handle: "allbank", provider: "Indian Bank", bank: "Indian Bank", category: "bank" },
  { handle: "indie", provider: "IndusInd Bank", bank: "IndusInd Bank", category: "bank" },
  { handle: "induspay", provider: "IndusInd Bank", bank: "IndusInd Bank", category: "bank" },
  { handle: "drindus", provider: "IndusInd Bank", bank: "IndusInd Bank", category: "bank" },
  { handle: "jiopartner", provider: "Jio Payments Bank", bank: "Jio Payments Bank", category: "payments-bank" },
  { handle: "jkb", provider: "Jammu & Kashmir Bank", bank: "Jammu & Kashmir Bank", category: "bank" },
  { handle: "janabank", provider: "Jana Small Finance Bank", bank: "Jana Small Finance Bank", category: "small-finance-bank" },
  { handle: "jsb", provider: "Janata Sahakari Bank", bank: "Janata Sahakari Bank", category: "cooperative-bank" },
  { handle: "kotak811", provider: "Kotak Mahindra Bank", bank: "Kotak Mahindra Bank", category: "bank" },
  { handle: "kotakpay", provider: "Kotak Mahindra Bank", bank: "Kotak Mahindra Bank", category: "bank" },
  { handle: "kotakbank", provider: "Kotak Mahindra Bank", bank: "Kotak Mahindra Bank", category: "bank" },
  { handle: "nsdlpbpay", provider: "NSDL Payments Bank", bank: "NSDL Payments Bank", category: "payments-bank" },
  { handle: "nsdlpbma", provider: "NSDL Payments Bank", bank: "NSDL Payments Bank", category: "payments-bank" },
  { handle: "slc", provider: "North East Small Finance Bank", bank: "North East Small Finance Bank", category: "small-finance-bank" },
  { handle: "psbank", provider: "Punjab & Sind Bank", bank: "Punjab & Sind Bank", category: "bank" },
  { handle: "pnbcc", provider: "Punjab National Bank", bank: "Punjab National Bank", category: "bank" },
  { handle: "pnbcorp", provider: "Punjab National Bank", bank: "Punjab National Bank", category: "bank" },
  { handle: "rblbank", provider: "RBL Bank", bank: "RBL Bank", category: "bank" },
  { handle: "sbmbank", provider: "SBM Bank", bank: "SBM Bank", category: "bank" },
  { handle: "sbipay", provider: "State Bank of India", bank: "State Bank of India", category: "bank" },
  { handle: "druco", provider: "UCO Bank", bank: "UCO Bank", category: "bank" },
  { handle: "ubi", provider: "Union Bank of India", bank: "Union Bank of India", category: "bank" },
  { handle: "andb", provider: "Union Bank of India", bank: "Union Bank of India", category: "bank" },
  { handle: "corp", provider: "Union Bank of India", bank: "Union Bank of India", category: "bank" },
  { handle: "unitypay", provider: "Unity Small Finance Bank", bank: "Unity Small Finance Bank", category: "small-finance-bank" },
  { handle: "unitybank", provider: "Unity Small Finance Bank", bank: "Unity Small Finance Bank", category: "small-finance-bank" },
  { handle: "unitype", provider: "Unity Small Finance Bank", bank: "Unity Small Finance Bank", category: "small-finance-bank" },
  { handle: "utkarshbank", provider: "Utkarsh Small Finance Bank", bank: "Utkarsh Small Finance Bank", category: "small-finance-bank" },
  { handle: "yespay", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "yes", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "yesgo", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "ypbiz", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "bpyes", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "dbpay", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "mbank", provider: "YES Bank", bank: "YES Bank", category: "bank" },
  { handle: "ntb", provider: "Nainital Bank", bank: "Nainital Bank", category: "bank" },
] as const;

/**
 * Fast lookup map for O(1) handle validation and provider retrieval.
 */
export const NPCI_HANDLES_MAP: ReadonlyMap<string, UpiHandleInfo> = new Map(
  NPCI_HANDLES_LIST.map((item) => [item.handle.toLowerCase(), item])
);

/**
 * Number of handles in this package.
 */
export const TOTAL_KNOWN_HANDLES = NPCI_HANDLES_MAP.size;

/** Drops surrounding spaces and one leading '@', then lowercases. */
function cleanHandle(handle: string): string {
  return handle.trim().replace(/^@/, "").trim().toLowerCase();
}

/**
 * Checks whether a given handle is in this package's handle list.
 * Accepts handle with or without leading '@' and is case-insensitive.
 *
 * @param handle - UPI handle (e.g. "okhdfcbank" or "@okhdfcbank")
 * @returns `true` if the handle is known, `false` otherwise
 */
export function isKnownUpiHandle(handle: string): boolean {
  if (!handle || typeof handle !== "string") return false;
  const cleaned = cleanHandle(handle);
  return NPCI_HANDLES_MAP.has(cleaned);
}

/**
 * Retrieves metadata for a known UPI handle.
 *
 * @param handle - UPI handle (e.g. "okhdfcbank" or "@okhdfcbank")
 * @returns Handle metadata or `undefined` if not recognized
 */
export function getHandleInfo(handle: string): UpiHandleInfo | undefined {
  if (!handle || typeof handle !== "string") return undefined;
  const cleaned = cleanHandle(handle);
  return NPCI_HANDLES_MAP.get(cleaned);
}

/**
 * Returns the provider/app name for a handle or full VPA.
 *
 * @param handleOrVpa - UPI handle or full VPA (e.g. "user@okhdfcbank" or "okhdfcbank")
 * @returns Provider name (e.g. "Google Pay") or `undefined`
 */
export function getUpiProvider(handleOrVpa: string): string | undefined {
  if (!handleOrVpa || typeof handleOrVpa !== "string") return undefined;
  const parts = handleOrVpa.split("@");
  if (parts.length > 2) return undefined;
  const handle = parts.length > 1 ? parts[1] : parts[0];
  return getHandleInfo(handle)?.provider;
}

/**
 * Returns every handle in this package.
 */
export function getAllHandles(): readonly UpiHandleInfo[] {
  return NPCI_HANDLES_LIST;
}
