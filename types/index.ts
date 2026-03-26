export interface MempoolFees {
  economyFee: number;
  fastestFee: number;
  halfHourFee: number;
  hourFee: number;
  minimumFee: number;
}

export interface Transaction {
  fee: number;
  rate: number;
  txid: string;
  value: number;
  vsize: number;
}
