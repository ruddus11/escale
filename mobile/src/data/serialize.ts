// 비동기 작업을 들어온 순서대로 하나씩 실행하는 직렬화 도우미
export function createSerializer() {
  let tail: Promise<unknown> = Promise.resolve();
  // 앞 작업의 실패는 그 작업을 부른 쪽에만 전달하고, 뒤 작업은 계속 실행한다.
  return <R>(task: () => Promise<R>): Promise<R> => {
    const result = tail.then(task);
    tail = result.catch(() => undefined);
    return result;
  };
}
