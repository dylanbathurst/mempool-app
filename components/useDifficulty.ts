import mempoolJS from "@mempool/mempool.js";
import { useQuery } from "@tanstack/react-query";
import { QueryKey } from "./useBlockInfo";

const {
  bitcoin: { difficulty },
} = mempoolJS({
  hostname: "mempool.space",
});

const fetchDifficulty = () => {
  return difficulty.getDifficultyAdjustment();
};

const useDifficulty = () => {
  return useQuery({
    queryKey: [QueryKey.Difficulty],
    queryFn: fetchDifficulty,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 20,
  });
};

export default useDifficulty;
