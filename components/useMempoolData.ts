import { useContext, useEffect, useState } from "react";
import { MempoolFees, Transaction } from "@/types";
import { MempoolSocketContext } from "@/providers/MempoolProvider";

const useMempoolData = () => {
  const { ws } = useContext(MempoolSocketContext);
  const [blocks, setBlocks] = useState<any[]>();
  const [mempoolBlocks, setMempoolBlocks] = useState<any[]>();
  const [mempoolBlocksLoading, setMempoolBlocksLoading] = useState(true);
  const [fees, setFees] = useState<MempoolFees>();
  const [feesLoading, setFeesLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>();

  useEffect(() => {
    if (!ws || ws.readyState !== 1) return;

    const wsInit = async () => {
      try {
        ws.send(JSON.stringify({ action: "init" }));
        ws.send(
          JSON.stringify({
            action: "want",
            data: ["blocks", "mempool-blocks"],
          })
        );

        ws.onmessage = ({ data }) => {
          const res = JSON.parse(data.toString());
          if (res.blocks) {
            setBlocks(res.blocks);
          }
          if (res.fees) {
            setFees(res.fees);
            setFeesLoading(false);
          }
          if (res.transactions) {
            setTransactions(res.transactions);
          }
          if (res["mempool-blocks"]) {
            setMempoolBlocks(res["mempool-blocks"]);
            setMempoolBlocksLoading(false);
          }
        };

        ws.onerror = (error) => {
          console.log(error);
        };
      } catch (error) {
        console.log(error);
      }
    };

    wsInit();
  }, [ws?.readyState]);

  return {
    blocks,
    mempoolBlocks,
    fees,
    mempoolBlocksLoading,
    feesLoading,
    transactions,
  };
};

export default useMempoolData;
