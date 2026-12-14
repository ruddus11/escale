// 저장 요청을 들어온 순서대로 하나씩 실행하는 직렬화 도우미의 동작을 확인하는 테스트
import { describe, expect, it } from "vitest";
import { createSerializer } from "../src/data/serialize";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("createSerializer", () => {
  it("동시에 들어온 작업을 겹치지 않고 들어온 순서대로 실행한다", async () => {
    const run = createSerializer();
    const log: string[] = [];
    const task = (name: string, ms: number) => run(async () => {
      log.push(`start ${name}`);
      await delay(ms);
      log.push(`end ${name}`);
      return name;
    });
    const results = await Promise.all([task("a", 20), task("b", 1), task("c", 1)]);
    expect(results).toEqual(["a", "b", "c"]);
    expect(log).toEqual(["start a", "end a", "start b", "end b", "start c", "end c"]);
  });

  it("앞 작업이 실패해도 뒤 작업은 실행하고, 실패는 그 작업을 부른 쪽에만 전달한다", async () => {
    const run = createSerializer();
    const failed = run(async () => { throw new Error("boom"); });
    const after = run(async () => "ok");
    await expect(failed).rejects.toThrow("boom");
    await expect(after).resolves.toBe("ok");
  });

  it("각 작업은 앞 작업이 끝난 뒤의 값을 볼 수 있다", async () => {
    const run = createSerializer();
    let value = 0;
    const add = (n: number) => run(async () => { const base = value; await delay(5); value = base + n; });
    await Promise.all([add(1), add(10), add(100)]);
    expect(value).toBe(111);
  });
});
