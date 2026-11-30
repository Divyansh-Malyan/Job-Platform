import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { read } from "../api/queries";

export function useListing(path, accountId, resource) {
  const [params, setParams] = useSearchParams();
  const urlSearch = params.get("search") || "";
  const [search, setSearch] = useState(urlSearch);
  const [previous, setPrevious] = useState(urlSearch);
  if (previous !== urlSearch) {
    setPrevious(urlSearch);
    setSearch(urlSearch);
  }
  const timer = useRef();
  const signature = params.toString();
  useEffect(() => () => clearTimeout(timer.current), [signature]);
  function change(key, values, replace = false) {
    clearTimeout(timer.current);
    const next = new URLSearchParams(params);
    next.delete(key);
    if (key !== "page") next.delete("page");
    for (const value of [].concat(values)) {
      if (value !== "") next.append(key, value);
    }
    if (key !== "search" && search !== urlSearch) {
      if (search) next.set("search", search);
      else next.delete("search");
      next.delete("page");
    }
    setParams(next, { replace });
  }
  function editSearch(value) {
    setSearch(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => change("search", value, true), 300);
  }
  const isPublic = path === "/jobs";
  const query = useQuery({
    queryKey: isPublic ? ["jobs", "list", signature] : ["account", accountId, resource, path, signature],
    queryFn: ({ signal }) => read(path + "?" + signature, signal),
    enabled: isPublic || Boolean(accountId),
    placeholderData: (data, prior) => prior?.queryKey[0] === "jobs" ||
      (prior?.queryKey[1] === accountId && prior?.queryKey[3] === path) ? keepPreviousData(data) : undefined,
  });
  const pagination = query.data?.pagination;
  useEffect(() => {
    if (!pagination || query.isPlaceholderData) return;
    const lastPage = Math.max(1, pagination.totalPages);
    if (Number(params.get("page") || 1) > lastPage) {
      const next = new URLSearchParams(params);
      next.set("page", String(lastPage));
      setParams(next, { replace: true });
    }
  }, [pagination, params, query.isPlaceholderData, setParams]);

  return { query, params, search, editSearch, change, onPage: page => change("page", String(page)) };
}
