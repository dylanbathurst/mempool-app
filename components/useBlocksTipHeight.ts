import mempoolJS from "@mempool/mempool.js";
import { useQuery } from "@tanstack/react-query";
import { QueryKey } from "./useBlockInfo";

const {
  bitcoin: { blocks },
} = mempoolJS({
  hostname: "mempool.space",
});

const useBlocksTipHeight = () => {
  return useQuery({
    queryKey: [QueryKey.BlocksTipHeight],
    queryFn: () => blocks.getBlocksTipHeight(),
    staleTime: 1000 * 60,
  });
};

export default useBlocksTipHeight;
