import { useCallback, useEffect, useRef, useState } from "react";
import { createSerializer } from "./serialize";
import { notebookRepository } from "./sqlite";
import type { NotebookData } from "./model";
import type { Key } from "../i18n/strings";
import { KeyedError } from "../i18n/errors";
export function useNotebook() {
  const [data, setData] = useState<NotebookData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<Key | "">("");
  const current = useRef(data);
  // 저장 요청은 거부하지 않고 순서대로 처리한다. update는 자기 차례에 최신 수첩을 받아 실행된다.
  const [serialize] = useState(createSerializer);
  const pending = useRef(0);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const next = await notebookRepository.load();
      current.current = next;
      setData(next);
    } catch {
      setError("store.loadFailed");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  async function commit(
    update: (value: NotebookData) => NotebookData,
    recovery?: NotebookData,
  ) {
    pending.current++;
    setSaving(true);
    try {
      await serialize(async () => {
        if (!current.current && !recovery) throw new KeyedError("common.tryLater");
        try {
          const next = recovery ?? update(current.current!);
          await notebookRepository.save(next);
          current.current = next;
          setData(next);
          setError("");
        } catch (e) {
          setError("store.saveFailed");
          throw e;
        }
      });
    } finally {
      if (--pending.current === 0) setSaving(false);
    }
  }
  return { data, loading, saving, error, load, commit };
}
