import mempoolJS from "@mempool/mempool.js";
import { Tx } from "@mempool/mempool.js/lib/interfaces/bitcoin/transactions";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export enum QueryKey {
  Block = "block",
  BlockTxs = "blockTxs",
  Blocks = "blocks",
  BlocksTipHeight = "blocksTipHeight",
  Difficulty = "difficulty",
  Transaction = "transaction",
}

const {
  bitcoin: { blocks },
} = mempoolJS({
  hostname: "mempool.space",
});

const fetchBlock = (hash: string) => {
  return blocks.getBlock({ hash });
};

const fetchBlocks = (height?: number) => {
  if (!height) return;
  return fetch(`https://mempool.space/api/v1/blocks/${height}`).then(
    async (res) => {
      const json = await res.json();
      return json;
    }
  );
};

interface TxMeta {
  hash?: string;
}
export const fetchBlockTxs = async ({
  pageParam,
  meta,
}: {
  meta: TxMeta | undefined;
  pageParam: number;
}) => {
  const txs = blocks.getBlockTxs({
    hash: meta?.hash!,
    start_index: pageParam * 25,
  });
  return txs as unknown as Tx[];
};

const useBlockInfo = (hashOrHeight?: string) => {
  const [hash, setHash] = useState(
    hashOrHeight && hashOrHeight.length >= 20 ? hashOrHeight : undefined
  );
  const [height, setHeight] = useState(
    hashOrHeight && hashOrHeight.length < 20 ? hashOrHeight : undefined
  );

  useEffect(() => {
    if (!hashOrHeight) return;
    if (String(hashOrHeight).length > 20) {
      setHash(hashOrHeight);
      setHeight(undefined);
    } else {
      setHeight(hashOrHeight);
      setHash(undefined);
    }
  }, [hashOrHeight]);

  const { data: blockData } = useQuery({
    queryKey: [QueryKey.Block, hash],
    queryFn: () => fetchBlock(hash!),
    enabled: !!hash,
    placeholderData: keepPreviousData,
    staleTime: 10000,
  });

  const { data: blocksData } = useQuery({
    queryKey: [QueryKey.Blocks, height],
    queryFn: () => height && fetchBlocks(Number(height)),
    enabled: !!height,
    placeholderData: keepPreviousData,
    staleTime: 10000,
  });

  useEffect(() => {
    if (blockData && !height) {
      setHeight(String(blockData.height));
    } else if (blocksData && !hash) {
      setHash(blocksData[0].id);
    }
  }, [blockData, blocksData]);

  return { block: blockData, blocks: blocksData };
};

export default useBlockInfo;
