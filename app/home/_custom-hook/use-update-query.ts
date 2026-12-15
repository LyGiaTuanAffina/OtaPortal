import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

const useUpdateQuery = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const updateQuery = useCallback(
    (data: { key: string; value: string }[]) => {
      const params = new URLSearchParams(searchParams.toString());
      data.forEach((item) => {
        params.set(item.key, item.value ?? "");
      });
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams],
  );

  return updateQuery;
};

export default useUpdateQuery;
