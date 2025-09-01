export class MinHeap {
  private a: number[] = [];

  size(): number { return this.a.length; }
  isEmpty(): boolean { return this.a.length === 0; }
  peek(): number | undefined { return this.a[0]; }

  insert(x: number): void {
    this.a.push(x);
    this.siftUp(this.a.length - 1);
  }

  extractMin(): number | undefined {
    if (this.a.length === 0) return undefined;
    const min = this.a[0];
    const last = this.a.pop()!;
    if (this.a.length > 0) {
      this.a[0] = last;
      this.siftDown(0);
    }
    return min;
  }

  heapify(arr: number[]): void {
    this.a = arr.slice();
    for (let i = Math.floor((this.a.length - 2) / 2); i >= 0; i--) {
      this.siftDown(i);
    }
  }

  private parent(i: number) { return Math.floor((i - 1) / 2); }
  private left(i: number) { return 2 * i + 1; }
  private right(i: number) { return 2 * i + 2; }

  private siftUp(i: number): void {
    while (i > 0) {
      const p = this.parent(i);
      if (this.a[p]! <= this.a[i]!) break;
      [this.a[i], this.a[p]] = [this.a[p]!, this.a[i]!];
      i = p;
    }
  }

  private siftDown(i: number): void {
    const n = this.a.length;
    while (true) {
      const l = this.left(i), r = this.right(i);
      let smallest = i;
      if (l < n && this.a[l]! < this.a[smallest]!) smallest = l;
      if (r < n && this.a[r]! < this.a[smallest]!) smallest = r;
      if (smallest === i) break;
      [this.a[i], this.a[smallest]] = [this.a[smallest]!, this.a[i]!];
      i = smallest;
    }
  }
}

export class MaxHeap {
  private a: number[] = [];

  size(): number { return this.a.length; }
  isEmpty(): boolean { return this.a.length === 0; }
  peek(): number | undefined { return this.a[0]; }

  insert(x: number): void {
    this.a.push(x);
    this.siftUp(this.a.length - 1);
  }

  extractMax(): number | undefined {
    if (this.a.length === 0) return undefined;
    const max = this.a[0];
    const last = this.a.pop()!;
    if (this.a.length > 0) {
      this.a[0] = last;
      this.siftDown(0);
    }
    return max;
  }

  heapify(arr: number[]): void {
    this.a = arr.slice();
    for (let i = Math.floor((this.a.length - 2) / 2); i >= 0; i--) {
      this.siftDown(i);
    }
  }

  private parent(i: number) { return Math.floor((i - 1) / 2); }
  private left(i: number) { return 2 * i + 1; }
  private right(i: number) { return 2 * i + 2; }

  private siftUp(i: number): void {
    while (i > 0) {
      const p = this.parent(i);
      if (this.a[p]! >= this.a[i]!) break;
      [this.a[i], this.a[p]] = [this.a[p]!, this.a[i]!];
      i = p;
    }
  }

  private siftDown(i: number): void {
    const n = this.a.length;
    while (true) {
      const l = this.left(i), r = this.right(i);
      let largest = i;
      if (l < n && this.a[l]! > this.a[largest]!) largest = l;
      if (r < n && this.a[r]! > this.a[largest]!) largest = r;
      if (largest === i) break;
      [this.a[i], this.a[largest]] = [this.a[largest]!, this.a[i]!];
      i = largest;
    }
  }
}