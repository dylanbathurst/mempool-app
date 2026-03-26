import mempoolJS from "@mempool/mempool.js";
import { useQuery } from "@tanstack/react-query";
import { QueryKey } from "./useBlockInfo";

const {
  bitcoin: { transactions },
} = mempoolJS({
  hostname: "mempool.space",
});

const fetchTx = (txid: string) => {
  return transactions.getTx({ txid });
};

const useTransaction = (txid: string) => {
  return useQuery({
    queryKey: [QueryKey.Transaction, txid],
    queryFn: () => fetchTx(txid),
  });
};

export default useTransaction;
