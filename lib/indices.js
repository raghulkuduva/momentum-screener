// NSE Index constituents with Yahoo Finance ticker symbols
export const INDICES = {
  'NIFTY_50': {
    name: 'Nifty 50',
    description: 'Top 50 companies by market cap',
    stocks: [
      'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
      'HINDUNILVR.NS', 'ITC.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'KOTAKBANK.NS',
      'LT.NS', 'AXISBANK.NS', 'ASIANPAINT.NS', 'MARUTI.NS', 'SUNPHARMA.NS',
      'TITAN.NS', 'BAJFINANCE.NS', 'ULTRACEMCO.NS', 'NESTLEIND.NS', 'WIPRO.NS',
      'HCLTECH.NS', 'ONGC.NS', 'NTPC.NS', 'POWERGRID.NS', 'M&M.NS',
      'TATAMOTORS.NS', 'TATASTEEL.NS', 'ADANIPORTS.NS', 'COALINDIA.NS', 'BAJAJFINSV.NS',
      'TECHM.NS', 'JSWSTEEL.NS', 'INDUSINDBK.NS', 'HINDALCO.NS', 'DIVISLAB.NS',
      'DRREDDY.NS', 'CIPLA.NS', 'APOLLOHOSP.NS', 'EICHERMOT.NS', 'HEROMOTOCO.NS',
      'BRITANNIA.NS', 'GRASIM.NS', 'ADANIENT.NS', 'TATACONSUM.NS', 'BAJAJ-AUTO.NS',
      'BPCL.NS', 'SHRIRAMFIN.NS', 'SBILIFE.NS', 'HDFCLIFE.NS', 'LTIM.NS'
    ]
  },

  'NIFTY_NEXT_50': {
    name: 'Nifty Next 50',
    description: 'Next 50 large-cap companies',
    stocks: [
      'ADANIGREEN.NS', 'ADANIPOWER.NS', 'ATGL.NS', 'AMBUJACEM.NS', 'BAJAJHLDNG.NS',
      'BEL.NS', 'BERGEPAINT.NS', 'BOSCHLTD.NS', 'CHOLAFIN.NS', 'COLPAL.NS',
      'DABUR.NS', 'DLF.NS', 'DMART.NS', 'GAIL.NS', 'GODREJCP.NS',
      'HAVELLS.NS', 'HDFCAMC.NS', 'ICICIGI.NS', 'ICICIPRULI.NS', 'INDIGO.NS',
      'JINDALSTEL.NS', 'LICHSGFIN.NS', 'LUPIN.NS', 'MARICO.NS', 'MCDOWELL-N.NS',
      'MOTHERSON.NS', 'MUTHOOTFIN.NS', 'NAUKRI.NS', 'NMDC.NS', 'PAGEIND.NS',
      'PETRONET.NS', 'PGHH.NS', 'PIDILITIND.NS', 'PFC.NS', 'RECLTD.NS',
      'SBICARD.NS', 'SIEMENS.NS', 'TATAPOWER.NS', 'TORNTPHARM.NS', 'TRENT.NS',
      'TVSMOTOR.NS', 'UBL.NS', 'VEDL.NS', 'VOLTAS.NS', 'ZOMATO.NS',
      'ZYDUSLIFE.NS', 'ABBOTINDIA.NS', 'ACC.NS', 'ALKEM.NS', 'CANBK.NS'
    ]
  },

  'NIFTY_BANK': {
    name: 'Nifty Bank',
    description: 'Banking sector stocks',
    stocks: [
      'HDFCBANK.NS', 'ICICIBANK.NS', 'SBIN.NS', 'KOTAKBANK.NS', 'AXISBANK.NS',
      'INDUSINDBK.NS', 'BANDHANBNK.NS', 'FEDERALBNK.NS', 'IDFCFIRSTB.NS', 'PNB.NS',
      'BANKBARODA.NS', 'AUBANK.NS'
    ]
  },

  'NIFTY_IT': {
    name: 'Nifty IT',
    description: 'Information Technology sector',
    stocks: [
      'TCS.NS', 'INFY.NS', 'HCLTECH.NS', 'WIPRO.NS', 'TECHM.NS',
      'LTIM.NS', 'PERSISTENT.NS', 'COFORGE.NS', 'MPHASIS.NS', 'LTTS.NS'
    ]
  },

  'NIFTY_PHARMA': {
    name: 'Nifty Pharma',
    description: 'Pharmaceutical sector',
    stocks: [
      'SUNPHARMA.NS', 'DIVISLAB.NS', 'DRREDDY.NS', 'CIPLA.NS', 'APOLLOHOSP.NS',
      'LUPIN.NS', 'TORNTPHARM.NS', 'ALKEM.NS', 'BIOCON.NS', 'LAURUSLABS.NS',
      'AUROPHARMA.NS', 'ABBOTINDIA.NS', 'IPCALAB.NS', 'GLENMARK.NS', 'MANKIND.NS'
    ]
  },

  'NIFTY_AUTO': {
    name: 'Nifty Auto',
    description: 'Automobile sector',
    stocks: [
      'MARUTI.NS', 'M&M.NS', 'TATAMOTORS.NS', 'EICHERMOT.NS', 'HEROMOTOCO.NS',
      'BAJAJ-AUTO.NS', 'TVSMOTOR.NS', 'ASHOKLEY.NS', 'MOTHERSON.NS', 'BOSCHLTD.NS',
      'EXIDEIND.NS', 'MRF.NS', 'APOLLOTYRE.NS', 'BALKRISIND.NS', 'BHARATFORG.NS'
    ]
  },

  'NIFTY_FMCG': {
    name: 'Nifty FMCG',
    description: 'Fast Moving Consumer Goods',
    stocks: [
      'HINDUNILVR.NS', 'ITC.NS', 'NESTLEIND.NS', 'BRITANNIA.NS', 'TATACONSUM.NS',
      'DABUR.NS', 'MARICO.NS', 'GODREJCP.NS', 'COLPAL.NS', 'PGHH.NS',
      'MCDOWELL-N.NS', 'UBL.NS', 'EMAMILTD.NS', 'VBL.NS', 'RADICO.NS'
    ]
  },

  'NIFTY_METAL': {
    name: 'Nifty Metal',
    description: 'Metals & Mining sector',
    stocks: [
      'TATASTEEL.NS', 'JSWSTEEL.NS', 'HINDALCO.NS', 'COALINDIA.NS', 'VEDL.NS',
      'JINDALSTEL.NS', 'NMDC.NS', 'SAIL.NS', 'HINDZINC.NS', 'NATIONALUM.NS',
      'RATNAMANI.NS', 'WELCORP.NS', 'APLAPOLLO.NS', 'JSWENERGY.NS', 'MOIL.NS'
    ]
  },

  'NIFTY_ENERGY': {
    name: 'Nifty Energy',
    description: 'Oil, Gas & Energy sector',
    stocks: [
      'RELIANCE.NS', 'ONGC.NS', 'NTPC.NS', 'POWERGRID.NS', 'BPCL.NS',
      'ADANIGREEN.NS', 'ADANIPOWER.NS', 'ATGL.NS', 'GAIL.NS', 'TATAPOWER.NS',
      'IOC.NS', 'ADANITRANS.NS', 'TORNTPOWER.NS', 'NHPC.NS', 'SJVN.NS'
    ]
  },

  'NIFTY_REALTY': {
    name: 'Nifty Realty',
    description: 'Real Estate sector',
    stocks: [
      'DLF.NS', 'GODREJPROP.NS', 'OBEROIRLTY.NS', 'PHOENIXLTD.NS', 'PRESTIGE.NS',
      'BRIGADE.NS', 'SOBHA.NS', 'LODHA.NS', 'IBREALEST.NS', 'MAHLIFE.NS'
    ]
  },

  'NIFTY_MEDIA': {
    name: 'Nifty Media',
    description: 'Media & Entertainment',
    stocks: [
      'ZEEL.NS', 'PVRINOX.NS', 'SUNTV.NS', 'NAZARA.NS', 'HATHWAY.NS',
      'TV18BRDCST.NS', 'NETWORK18.NS', 'DISHTV.NS', 'SAREGAMA.NS', 'TIPS.NS'
    ]
  },

  'NIFTY_PSU_BANK': {
    name: 'Nifty PSU Bank',
    description: 'Public Sector Banks',
    stocks: [
      'SBIN.NS', 'PNB.NS', 'BANKBARODA.NS', 'CANBK.NS', 'UNIONBANK.NS',
      'BANKINDIA.NS', 'CENTRALBK.NS', 'INDIANB.NS', 'MAHABANK.NS', 'JKBANK.NS',
      'IOBBANK.NS', 'UCOBANK.NS'
    ]
  },

  'NIFTY_MIDCAP_50': {
    name: 'Nifty Midcap 50',
    description: 'Top 50 mid-cap companies',
    stocks: [
      'ADANIPORTS.NS', 'ADANIPOWER.NS', 'ADANIGREEN.NS', 'ATGL.NS', 'AMBUJACEM.NS',
      'ASTRAL.NS', 'AUROPHARMA.NS', 'BANDHANBNK.NS', 'BANKBARODA.NS', 'BEL.NS',
      'BERGEPAINT.NS', 'BIOCON.NS', 'BOSCHLTD.NS', 'CANBK.NS', 'CHOLAFIN.NS',
      'COLPAL.NS', 'CONCOR.NS', 'COFORGE.NS', 'CUMMINSIND.NS', 'DABUR.NS',
      'DEEPAKNTR.NS', 'DLF.NS', 'DMART.NS', 'ESCORTS.NS', 'GAIL.NS',
      'GLENMARK.NS', 'GODREJCP.NS', 'GODREJPROP.NS', 'GUJGASLTD.NS', 'HAVELLS.NS',
      'HDFCAMC.NS', 'HINDPETRO.NS', 'ICICIGI.NS', 'ICICIPRULI.NS', 'IDEA.NS',
      'INDHOTEL.NS', 'INDIGO.NS', 'INDUSTOWER.NS', 'JINDALSTEL.NS', 'LICHSGFIN.NS',
      'LUPIN.NS', 'MARICO.NS', 'MCDOWELL-N.NS', 'MFSL.NS', 'MOTHERSON.NS',
      'MPHASIS.NS', 'MRF.NS', 'MUTHOOTFIN.NS', 'NAUKRI.NS', 'NMDC.NS'
    ]
  },

  'NIFTY_SMALLCAP_50': {
    name: 'Nifty Smallcap 50',
    description: 'Top 50 small-cap companies',
    stocks: [
      'AARTIIND.NS', 'AFFLE.NS', 'ANGELONE.NS', 'APARINDS.NS', 'APLAPOLLO.NS',
      'ASAHIINDIA.NS', 'ASHOKA.NS', 'ASTERDM.NS', 'BAJAJHLDNG.NS', 'BALRAMCHIN.NS',
      'BATAINDIA.NS', 'BEML.NS', 'BHARATFORG.NS', 'BIRLACORPN.NS', 'BLUEDART.NS',
      'BRIGADE.NS', 'CANFINHOME.NS', 'CAPLIPOINT.NS', 'CARBORUNIV.NS', 'CASTROLIND.NS',
      'CEATLTD.NS', 'CENTRALBK.NS', 'CENTURYPLY.NS', 'CENTURYTEX.NS', 'CERA.NS',
      'CHAMBLFERT.NS', 'CHOLAHLDNG.NS', 'CROMPTON.NS', 'CSBBANK.NS', 'CUB.NS',
      'CYIENT.NS', 'DCBBANK.NS', 'DEEPAKFERT.NS', 'DELTACORP.NS', 'DIXON.NS',
      'DALBHARAT.NS', 'EIDPARRY.NS', 'ELGIEQUIP.NS', 'EMAMILTD.NS', 'ENDURANCE.NS',
      'EQUITAS.NS', 'ESABINDIA.NS', 'FINEORG.NS', 'FINCABLES.NS', 'FLUOROCHEM.NS',
      'FORTIS.NS', 'GALAXYSURF.NS', 'GESHIP.NS', 'GILLETTE.NS', 'GLAXO.NS'
    ]
  },

  'NIFTY_INFRASTRUCTURE': {
    name: 'Nifty Infrastructure',
    description: 'Infrastructure sector',
    stocks: [
      'LT.NS', 'ADANIPORTS.NS', 'NTPC.NS', 'POWERGRID.NS', 'COALINDIA.NS',
      'GAIL.NS', 'ATGL.NS', 'ADANITRANS.NS', 'CONCOR.NS', 'IRB.NS',
      'GMRINFRA.NS', 'NBCC.NS', 'NCC.NS', 'PFC.NS', 'RECLTD.NS',
      'IRCTC.NS', 'IRFC.NS', 'RVNL.NS', 'NHPC.NS', 'SJVN.NS',
      'CESC.NS', 'TORNTPOWER.NS', 'JSWENERGY.NS', 'ADANIGREEN.NS', 'ADANIPOWER.NS',
      'TATAPOWER.NS', 'RELINFRA.NS', 'ASHOKLEY.NS', 'VOLTAS.NS', 'BLUEDART.NS'
    ]
  },

  'NIFTY_CONSUMPTION': {
    name: 'Nifty Consumption',
    description: 'Consumer goods & services',
    stocks: [
      'HINDUNILVR.NS', 'ITC.NS', 'MARUTI.NS', 'TITAN.NS', 'NESTLEIND.NS',
      'BRITANNIA.NS', 'TATACONSUM.NS', 'BAJAJ-AUTO.NS', 'DABUR.NS', 'MARICO.NS',
      'GODREJCP.NS', 'COLPAL.NS', 'PGHH.NS', 'MCDOWELL-N.NS', 'UBL.NS',
      'DMART.NS', 'TRENT.NS', 'JUBLFOOD.NS', 'PAGEIND.NS', 'BATAINDIA.NS',
      'RELAXO.NS', 'VBL.NS', 'VAIBHAVGBL.NS', 'SHOPERSTOP.NS', 'VMART.NS',
      'WESTLIFE.NS', 'ZOMATO.NS', 'NYKAA.NS', 'PVRINOX.NS', 'WONDERLA.NS'
    ]
  }
};

export function getIndexStocks(indexKey) {
  return INDICES[indexKey]?.stocks || [];
}

export function getIndexName(indexKey) {
  return INDICES[indexKey]?.name || indexKey;
}

export function getIndexDescription(indexKey) {
  return INDICES[indexKey]?.description || '';
}

