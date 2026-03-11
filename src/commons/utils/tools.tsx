export class tools {
  static getFirst<T>(array: T[]): T | undefined {
    return array.length > 0 ? array[0] : undefined;
  }

  static filterDuplicate<T>(
    arrayA: T[],
    arrayB: T[],
    compareFn: (item1: T, item2: T) => boolean,
  ): T[] {
    // 如果 A 数组为空，只需要对 B 数组进行自去重
    if (arrayA.length === 0) {
      return this.deduplicateArray(arrayB, compareFn);
    }

    // 1. 先对 B 数组进行自去重
    const deduplicatedB = this.deduplicateArray(arrayB, compareFn);

    // 2. 然后从去重后的 B 数组中，移除与 A 数组重复的元素
    return deduplicatedB.filter(itemB => {
      // 检查 B 中的当前项是否与 A 中的任何一项匹配
      // 如果 findIndex 返回 -1，说明没有找到匹配项，itemB 会被保留
      return arrayA.findIndex(itemA => compareFn(itemA, itemB)) === -1;
    });
  }

  /**
   * 辅助函数：对单个数组进行自去重
   * @param array - 需要去重的数组
   * @param compareFn - 比较函数，用于判断两个元素是否为“相同”
   * @returns 返回一个新数组，包含原数组中不重复的元素
   */
  static deduplicateArray<T>(
    array: T[],
    compareFn: (item1: T, item2: T) => boolean,
  ): T[] {
    return array.filter((currentItem, index, arr) => {
      // 检查当前项是否在它之前的元素中出现过
      // 如果 indexOf 找到的索引是当前索引，说明是第一次出现
      // 为了使用我们自定义的 compareFn，我们需要手动实现类似 indexOf 的逻辑
      const firstIndex = arr.findIndex(existingItem =>
        compareFn(currentItem, existingItem),
      );
      return firstIndex === index;
    });
  }

  // 辅助函数
  static formatTime = (timestamp?: number) => {
    if (!timestamp) return '';
    const seconds = Math.floor((Date.now() - timestamp * 1000) / 1000);
    if (seconds < 60) return '刚刚';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}分钟前`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    return `${days}天前`;
  };

  static formatCount = (count: number) => {
    if (count < 10000) return count.toString();
    return (count / 10000).toFixed(1) + '万';
  };
}
