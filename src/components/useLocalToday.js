import { useEffect, useState } from "react";

const localToday = () => new Date().toDateString();

export function useLocalToday() {
  const [today, setToday] = useState(localToday);

  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setToday(now.toDateString());
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timer = setTimeout(refresh, midnight - now);
    }

    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  return today;
}

export function wasPostedToday(createdAt, today) {
  return Boolean(createdAt) && new Date(createdAt).toDateString() === today;
}
